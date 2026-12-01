import "./Produk.css";
import Wa from "../assets/svg/wa.svg";
const images = Object.entries(
  import.meta.glob("/src/assets/product/*.{jpg,jpeg}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([path, imageUrl]) => {
    const fileName = path
      .split("/")
      .pop()
      .replace(/\.(jpe?g)$/i, "");

    return {
      imageUrl,
      name: fileName
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase()),
    };
  });

export default function Product() {
  const myNumb = "+6287773523901";
  const whatsappNumb = myNumb.replace("+", "");
  return (
    <section className="products" id="produk">
      <div className="products-heading">
        <p className="products-eyebrow">Koleksi Kami</p>
        <h2>Produk Roster Beton</h2>
        <p>Pilih motif roster yang sesuai dengan kebutuhan bangunan Anda.</p>
      </div>

      {images.length > 0 ? (
        <div className="products-grid">
          {images.map((product) => (
            <article className="product-card" key={product.imageUrl}>
              <img
                className="product-image"
                src={product.imageUrl}
                alt={product.name}
                loading="lazy"
              />
              <div className="product-info">
                {/* <h3>{product.name}</h3> */}
                {/* <a href="#kontak" className="product-button">
                  Detail
                </a> */}
                <a
                  className="c-wa"
                  href={`https://wa.me/${whatsappNumb}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Hubungi kami via WhatsApp"
                >
                  <img className="wa" src={Wa} alt="WhatsApp" />
                  <span>Hubungi Kami</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="products-empty">
          Belum ada gambar produk. Tambahkan file .jpg atau .jpeg ke folder
          src/assets/product.
        </p>
      )}
    </section>
  );
}
