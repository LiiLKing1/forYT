import { CheckCircle2, Trash2 } from "lucide-react";
import { AssetPreview } from "./AssetPreview.jsx";

export function AssetCard({ asset, accentColor, onToggleActive, onRemove }) {
  return (
    <article className={`asset-card ${asset.active ? "asset-card-active" : ""}`}>
      <AssetPreview asset={asset} accentColor={accentColor} />
      <div className="asset-card-body">
        <div className="asset-title-row">
          <h3>{asset.name}</h3>
          {asset.active ? <CheckCircle2 size={16} /> : null}
        </div>
        <p>{asset.sourceName}</p>
        <p className="asset-license">{asset.license}</p>
        <div className="asset-tags">
          <span>{asset.category}</span>
          <span>{asset.format}</span>
        </div>
        <div className="asset-actions">
          <label className="toggle-row">
            <input
              type="checkbox"
              checked={Boolean(asset.active)}
              onChange={(event) => onToggleActive(asset.id, event.target.checked)}
            />
            <span>Active</span>
          </label>
          {!asset.isStarter ? (
            <button
              type="button"
              className="icon-button"
              onClick={() => onRemove(asset.id)}
              aria-label={`Remove ${asset.name}`}
            >
              <Trash2 size={15} />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

