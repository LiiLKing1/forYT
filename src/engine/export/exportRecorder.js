function getSupportedMimeType() {
  const candidates = [
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ];

  return candidates.find((candidate) => MediaRecorder.isTypeSupported(candidate)) || "";
}

export function canRecordCanvas() {
  return typeof MediaRecorder !== "undefined" && typeof HTMLCanvasElement !== "undefined";
}

export async function recordCanvasToWebm({
  canvas,
  durationSeconds,
  quality = "preview",
  onProgress = () => {},
}) {
  if (!canvas) {
    throw new Error("Preview canvas is not ready.");
  }

  if (!canRecordCanvas() || typeof canvas.captureStream !== "function") {
    throw new Error("This browser does not support MediaRecorder canvas export.");
  }

  const fps = quality === "hd" ? 30 : 24;
  const stream = canvas.captureStream(fps);
  const mimeType = getSupportedMimeType();
  const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];

  recorder.ondataavailable = (event) => {
    if (event.data?.size) chunks.push(event.data);
  };

  const stopped = new Promise((resolve, reject) => {
    recorder.onstop = resolve;
    recorder.onerror = () => reject(new Error("Recording failed."));
  });

  const startedAt = performance.now();
  const durationMs = Math.max(1000, durationSeconds * 1000);
  const progressTimer = window.setInterval(() => {
    const elapsed = performance.now() - startedAt;
    onProgress(Math.min(1, elapsed / durationMs));
  }, 250);

  recorder.start(250);

  await new Promise((resolve) => {
    window.setTimeout(resolve, durationMs);
  });

  if (recorder.state !== "inactive") {
    recorder.stop();
  }

  await stopped;
  window.clearInterval(progressTimer);
  stream.getTracks().forEach((track) => track.stop());
  onProgress(1);

  const blob = new Blob(chunks, { type: mimeType || "video/webm" });
  return {
    blob,
    url: URL.createObjectURL(blob),
    fileName: `runner-video-${Date.now()}.webm`,
  };
}

export function downloadBlob({ url, fileName }) {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

