import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchaseActions from "@/components/product/ProductPurchaseActions";
import RelatedProducts from "@/components/product/RelatedProducts";
import ReviewSection from "@/components/product/ReviewSection";
import { getProductById, getProducts, getRelatedProducts } from "@/data/catalog";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  return {
    title: product
      ? `${product.name} — Malibu Joyería`
      : "Malibu Joyeria - Producto",
    description: product?.desc || "Detalle de producto Malibu Joyeria.",
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product);
  const composition = product.tags?.includes("dorado")
    ? "Aleación de metales con terminación dorada pulida."
    : "Materiales seleccionados y terminaciones de bijouterie premium.";

  const detailSections = [
    { title: "Descripción", content: <p>{product.desc}</p> },
    { title: "Composición", content: <p>{composition}</p> },
    {
      title: "Cuidados",
      content: (
        <ul>
          <li>Evitar el contacto frecuente con líquidos.</li>
          <li>Aplicar perfumes y cremas antes de usar la pieza.</li>
          <li>Guardar en un lugar seco y separado.</li>
        </ul>
      ),
    },
    { title: "Envío", content: <p>Envíos premium en toda Argentina y packaging de regalo.</p> },
  ];

  return (
    <main className="product-detail-page">
      <section className="product-detail-hero">
        <div className="container">
          <div className="product-detail-grid">
            <div className="product-detail-media">
              <ProductGallery images={product.images} transitionName={`product-${product.id}`} />
            </div>

            <div className="product-detail-info">
              <nav className="detail-breadcrumb" aria-label="Ruta del producto">
                <Link href="/">Inicio</Link>
                <Link href="/productos">Productos</Link>
                <strong>{product.category}</strong>
              </nav>

              <h1>{product.name}</h1>

              <ProductPurchaseActions product={product} />

              {/* Desktop: toda la información a la vista */}
              <div className="detail-info-sections">
                {detailSections.map((section) => (
                  <section key={section.title} className="detail-info-item">
                    <h2>{section.title}</h2>
                    {section.content}
                  </section>
                ))}
              </div>

              {/* Celular: secciones plegables con "+" para no alargar la página */}
              <div className="detail-accordion">
                {detailSections.map((section) => (
                  <details key={section.title}>
                    <summary>{section.title}</summary>
                    {section.content}
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="product-detail-support">
        <div className="container">
          <ReviewSection initialReviews={product.reviews} />
          <RelatedProducts products={relatedProducts} />
        </div>
      </section>
    </main>
  );
}
