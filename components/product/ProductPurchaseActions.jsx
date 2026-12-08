"use client";

import { useEffect, useMemo, useState } from "react";
import SizeSelector from "@/components/product/SizeSelector";
import { useCart } from "@/context/CartContext";

export default function ProductPurchaseActions({ product }) {
  const sizes = useMemo(
    () => (product.pricesBySize ? Object.keys(product.pricesBySize) : []),
    [product.pricesBySize]
  );
  const initialSize = sizes[1] || sizes[0] || null;
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [price, setPrice] = useState(
    initialSize ? product.pricesBySize[initialSize] : product.price
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [added]);

  const selectedProduct = {
    ...product,
    id: selectedSize ? `${product.id}-${selectedSize}` : product.id,
    name: selectedSize ? `${product.name} - Talle ${selectedSize}` : product.name,
    price,
  };

  const handleAdd = () => {
    for (let i = 0; i < quantity; i += 1) {
      addItem(selectedProduct);
    }
    setAdded(true);
  };

  return (
    <div className="detail-purchase-panel">
      {/* key: el precio re-anima al cambiar de talle */}
      <strong className="detail-price" key={price}>
        ${(price * quantity).toLocaleString("es-AR")}
      </strong>

      <SizeSelector
        pricesBySize={product.pricesBySize}
        selectedSize={selectedSize}
        onSizeChange={setSelectedSize}
        onPriceChange={setPrice}
      />

      <div className="detail-buy-row">
        <div className="detail-qty-control" aria-label="Cantidad">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label="Restar cantidad"
          >
            <i className="fa-solid fa-minus"></i>
          </button>
          <span aria-live="polite">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((value) => value + 1)}
            aria-label="Sumar cantidad"
          >
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>

        <button
          className={`detail-add-button ${added ? "is-added" : ""}`}
          type="button"
          onClick={handleAdd}
          aria-live="polite"
        >
          {added ? (
            <>
              <i className="fa-solid fa-check"></i> Agregado
            </>
          ) : (
            <>
              <i className="fa-solid fa-bag-shopping"></i> Agregar al carrito
            </>
          )}
        </button>
      </div>
    </div>
  );
}
