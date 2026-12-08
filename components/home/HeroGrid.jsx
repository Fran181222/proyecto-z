"use client";
import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const AUTOPLAY_MS = 5000;

const BEST_SELLERS = [
  {
    id: 1,
    name: "Set Golden Shore",
    desc: "Collar y anillo con brillo pulido.",
    image: "/img/display-shiny-elegant-gold-chain.jpg",
    href: "/sets",
    btnLabel: "Ver sets",
  },
  {
    id: 2,
    name: "Anillo Coral Luxe",
    desc: "Piedra coral y acabado luminoso.",
    image: "/img/expensive-golden-ring-displayed-white-coral-background.jpg",
    href: "/productos/anillo-coral-glow",
    btnLabel: "Ver anillo",
  },
  {
    id: 3,
    name: "Cadena Pacific Glow",
    desc: "Textura de alto brillo para layering.",
    image: "/img/vista-arriba-cadenas-oro-naturaleza-muerta_23-2149560671.avif",
    href: "/productos/cadena-pacific-glow",
    btnLabel: "Ver cadena",
  },
];

export default function HeroGrid() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = BEST_SELLERS.length;

  const go = useCallback((step) => setIndex((i) => (i + step + total) % total), [total]);

  const seller = BEST_SELLERS[index];

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Oferta */}
          <article className="hero-panel hero-offer">
            <Image
              className="hero-offer-image"
              src="/img/imagen-titulo.png"
              alt="Joyas Malibu"
              fill
              sizes="(max-width: 992px) 100vw, 58vw"
              preload
            />
            <div className="hero-offer-content">
              <span className="offer-badge">Hasta 35% OFF en sets</span>
              <div className="hero-offer-copy">
                <h1>Todo para ustedes</h1>
                <div className="hero-actions">
                  <Link className="btn-mali btn-gold" href="/productos">
                    Ver ofertas <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                  <Link className="btn-mali btn-glass" href="/sets">
                    Explorar sets
                  </Link>
                </div>
                <ul className="hero-metrics" aria-label="Malibu en números">
                  <li><strong>4.9★</strong> clientes</li>
                  <li><strong>+180</strong> sets al mes</li>
                  <li><strong>48h</strong> envío</li>
                </ul>
              </div>
            </div>
          </article>

          {/* Más vendidos: carrusel automático */}
          <article
            className="hero-panel hero-sellers"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-roledescription="carrusel"
            aria-label="Más vendidos"
          >
            {BEST_SELLERS.map((item, i) => (
              <Image
                key={item.id}
                className={`hero-seller-image ${i === index ? "is-active" : ""}`}
                src={item.image}
                alt={i === index ? item.name : ""}
                fill
                sizes="(max-width: 992px) 100vw, 42vw"
                preload={i === 0}
              />
            ))}

            <div className="hero-sellers-content">
              <div className="hero-sellers-top">
                <span className="hero-chip">
                  <i className="fa-solid fa-fire"></i> Más vendidos
                </span>
                <span className="hero-counter">
                  {String(index + 1).padStart(2, "0")}
                  <small>/{String(total).padStart(2, "0")}</small>
                </span>
                <div className="hero-arrows">
                  <button type="button" onClick={() => go(-1)} aria-label="Anterior">
                    <i className="fa-solid fa-arrow-left"></i>
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Siguiente">
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </div>

              <div className="hero-seller-copy" key={seller.id}>
                <h2>{seller.name}</h2>
                <p>{seller.desc}</p>
                <Link className="btn-mali btn-gold" href={seller.href}>
                  {seller.btnLabel} <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>

              <div className="hero-seller-controls">
                <div className="hero-progress" role="tablist" aria-label="Elegir producto">
                  {BEST_SELLERS.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={item.name}
                      className={`hero-progress-bar ${i < index ? "is-done" : ""} ${i === index ? "is-active" : ""}`}
                      style={{ "--autoplay": `${AUTOPLAY_MS}ms`, "--play": paused ? "paused" : "running" }}
                      onClick={() => setIndex(i)}
                    >
                      {/* El avance automático lo dispara el fin de la animación de la barra:
                          así la pausa (hover/foco) congela barra y carrusel a la vez. */}
                      <span onAnimationEnd={i === index ? () => go(1) : undefined} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
