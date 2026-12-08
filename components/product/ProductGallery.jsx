"use client";

import { useRef, useState, ViewTransition } from "react";
import Image from "next/image";

/**
 * Galería del detalle: las fotos viven en un riel con scroll-snap, así en el celular
 * se deslizan con el dedo y en desktop las miniaturas desplazan el riel.
 * `transitionName` conecta la foto principal con la tarjeta de origen (view transition).
 */
export default function ProductGallery({ images, transitionName }) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const hasMany = images.length > 1;

  const goTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: track.clientWidth * i, behavior: "smooth" });
    setActive(i);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== active) setActive(i);
  };

  return (
    <div className={`detail-gallery ${hasMany ? "" : "is-single"}`}>
      {hasMany && (
        <div className="detail-thumb-rail" aria-label="Imágenes del producto">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => goTo(i)}
              className={`detail-thumb ${i === active ? "active" : ""}`}
              aria-label={`Ver imagen ${i + 1}`}
              aria-current={i === active}
              type="button"
            >
              <Image src={img.src} alt="" fill sizes="100px" />
            </button>
          ))}
        </div>
      )}

      <ViewTransition name={transitionName} share="morph">
        <div className="detail-main-image">
          <div className="detail-main-track" ref={trackRef} onScroll={handleScroll}>
            {images.map((img, i) => (
              <div className="detail-slide" key={img.src}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 992px) 100vw, 55vw"
                  preload={i === 0}
                />
              </div>
            ))}
          </div>

          {hasMany && (
            <>
              <button
                type="button"
                className="detail-nav detail-nav-prev"
                onClick={() => goTo(Math.max(0, active - 1))}
                disabled={active === 0}
                aria-label="Imagen anterior"
              >
                <i className="fa-solid fa-chevron-left"></i>
              </button>
              <button
                type="button"
                className="detail-nav detail-nav-next"
                onClick={() => goTo(Math.min(images.length - 1, active + 1))}
                disabled={active === images.length - 1}
                aria-label="Imagen siguiente"
              >
                <i className="fa-solid fa-chevron-right"></i>
              </button>
              <div className="detail-gallery-dots" aria-hidden="true">
                {images.map((img, i) => (
                  <span className={i === active ? "active" : ""} key={img.src} />
                ))}
              </div>
            </>
          )}
        </div>
      </ViewTransition>
    </div>
  );
}
