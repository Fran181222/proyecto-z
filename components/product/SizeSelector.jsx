"use client";

export default function SizeSelector({ pricesBySize, selectedSize, onSizeChange, onPriceChange }) {
  const sizes = pricesBySize ? Object.keys(pricesBySize) : [];

  // Talle único: no hay nada que elegir.
  if (!sizes.length) return null;

  const handleSelect = (size) => {
    onSizeChange?.(size);
    onPriceChange?.(pricesBySize[size]);
  };

  return (
    <div className="detail-selector-row">
      <span className="selector-label">Talle</span>
      <div className="size-selector" role="group" aria-label="Seleccionar talle">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            className={`size-chip ${selectedSize === size ? "active" : ""}`}
            onClick={() => handleSelect(size)}
            aria-pressed={selectedSize === size}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
