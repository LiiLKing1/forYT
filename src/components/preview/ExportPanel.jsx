import { Download } from "lucide-react";
import { useState } from "react";
import {
  downloadBlob,
  recordCanvasToWebm,
} from "../../engine/export/exportRecorder.js";

export function ExportPanel({
  config,
  timeline,
  previewGenerated,
  canvas,
  onPrepareExport,
  onExportComplete,
  setStatus,
}) {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  async function handleExport() {
    if (!previewGenerated || !timeline) {
      setStatus({
        type: "error",
        message: "Export blocked.",
        errors: ["Generate a preview before exporting."],
        warnings: [],
      });
      return;
    }

    try {
      setExporting(true);
      setProgress(0);
      await onPrepareExport();
      const result = await recordCanvasToWebm({
        canvas,
        durationSeconds: timeline.totalDuration,
        quality: config.exportQuality,
        onProgress: setProgress,
      });
      downloadBlob(result);
      setStatus({
        type: "success",
        message: "WebM export completed and downloaded.",
        errors: [],
        warnings: [
          "Current browser export records the visible WebGL canvas in real time. MP4 conversion can be added later with ffmpeg.wasm or a backend render worker.",
        ],
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: "Export failed.",
        errors: [error.message],
        warnings: [],
      });
    } finally {
      setExporting(false);
      onExportComplete();
    }
  }

  return (
    <section className="panel export-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Export Panel</span>
          <h2>WebM recorder</h2>
        </div>
      </div>
      <p className="panel-copy">
        Export uses the browser MediaRecorder API and records the real preview canvas.
      </p>
      {exporting ? (
        <div className="export-progress">
          <span style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
      ) : null}
      <button
        type="button"
        className="primary-button full-width-button"
        onClick={handleExport}
        disabled={!previewGenerated || exporting}
      >
        <Download size={17} />
        {exporting ? `Exporting ${Math.round(progress * 100)}%` : "Export Video"}
      </button>
    </section>
  );
}

