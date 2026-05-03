import { useMemo, useState } from "react";
import { ASSET_CATEGORIES } from "../../utils/constants.js";
import { AssetCard } from "./AssetCard.jsx";
import { AssetUploader } from "./AssetUploader.jsx";
import { AssetUrlImporter } from "./AssetUrlImporter.jsx";

export function AssetLibraryPanel({
  assets,
  accentColor,
  onAddAsset,
  onToggleActive,
  onRemoveAsset,
  setStatus,
}) {
  const [filter, setFilter] = useState("runner");
  const filteredAssets = useMemo(
    () => assets.filter((asset) => asset.category === filter),
    [assets, filter],
  );

  return (
    <section className="panel asset-library-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Asset Library</span>
          <h2>Safe model sources</h2>
        </div>
        <span className="panel-count">{filteredAssets.length}</span>
      </div>

      <div className="asset-filter-row">
        {ASSET_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`filter-chip ${filter === category.id ? "filter-chip-active" : ""}`}
            onClick={() => setFilter(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="asset-import-grid">
        <AssetUploader onAddAsset={onAddAsset} setStatus={setStatus} />
        <AssetUrlImporter onAddAsset={onAddAsset} setStatus={setStatus} />
      </div>

      <div className="asset-grid">
        {filteredAssets.map((asset) => (
          <AssetCard
            key={asset.id}
            asset={asset}
            accentColor={accentColor}
            onToggleActive={onToggleActive}
            onRemove={onRemoveAsset}
          />
        ))}
      </div>
    </section>
  );
}

