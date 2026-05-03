import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import https from "node:https";
import { starterAssetManifest } from "../src/assets/starterAssetManifest.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const modelsDir = path.join(root, "public", "assets", "models");
const cacheManifestPath = path.join(modelsDir, "asset-cache-manifest.json");
const allowedExtensions = new Set([".glb", ".gltf"]);

function log(message) {
  console.log(`[assets] ${message}`);
}

function isDownloadable(asset) {
  if (!asset.sourceUrl?.startsWith("https://")) return false;
  if (!asset.localPath) return false;
  if (!asset.license || asset.license.toLowerCase().includes("unknown")) return false;
  return allowedExtensions.has(path.extname(asset.localPath).toLowerCase());
}

function downloadFile(url, destination) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, (response) => {
      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`HTTP ${response.statusCode}`));
        return;
      }

      fs.mkdir(path.dirname(destination), { recursive: true })
        .then(() => fs.open(destination, "wx"))
        .then((fileHandle) => {
          const stream = fileHandle.createWriteStream();
          response.pipe(stream);
          stream.on("finish", () => {
            stream.close();
            fileHandle.close().then(resolve);
          });
          stream.on("error", (error) => {
            fileHandle.close().finally(() => reject(error));
          });
        })
        .catch((error) => {
          if (error.code === "EEXIST") {
            response.resume();
            resolve();
            return;
          }
          reject(error);
        });
    });

    request.on("error", reject);
  });
}

async function main() {
  await fs.mkdir(modelsDir, { recursive: true });

  const downloaded = [];
  const skipped = [];

  for (const asset of starterAssetManifest) {
    const categoryDir = path.join(modelsDir, asset.category);
    await fs.mkdir(categoryDir, { recursive: true });

    if (!isDownloadable(asset)) {
      skipped.push({ id: asset.id, reason: "No confirmed downloadable CC0/commercial-safe model URL." });
      continue;
    }

    const destination = path.join(root, asset.localPath.replace(/^\//, ""));
    try {
      await downloadFile(asset.sourceUrl, destination);
      downloaded.push({ id: asset.id, path: asset.localPath });
      log(`ready ${asset.name}`);
    } catch (error) {
      skipped.push({ id: asset.id, reason: error.message });
      log(`skipped ${asset.name}: ${error.message}`);
    }
  }

  const cache = {
    generatedAt: new Date().toISOString(),
    note: "Only assets with confirmed safe source and license metadata are downloaded. Procedural primitives remain built in.",
    downloaded,
    skipped,
    starterAssets: starterAssetManifest,
  };

  await fs.writeFile(cacheManifestPath, JSON.stringify(cache, null, 2), "utf8");

  log(`downloaded: ${downloaded.length}`);
  log(`skipped: ${skipped.length}`);
  log(`cache manifest: ${path.relative(root, cacheManifestPath)}`);
}

main().catch((error) => {
  console.error(`[assets] failed: ${error.message}`);
  process.exitCode = 1;
});

