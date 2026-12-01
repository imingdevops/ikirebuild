export default function Kontak() {
  return (
    <main
      className="container"
      style={{ paddingTop: "2rem", paddingBottom: "3rem" }}
    >
      <h1 style={{ marginBottom: "1rem" }}>Kontak</h1>
      <p style={{ color: "var(--text-soft)", marginBottom: "1.5rem" }}>
        Silakan hubungi kami untuk pemesanan atau pertanyaan.
      </p>
      <ul style={{ listStyle: "none", lineHeight: 2 }}>
        <li>
          <i
            className="fas fa-phone-alt"
            style={{ color: "var(--accent)", marginRight: 8 }}
          ></i>{" "}
          0812-3456-7890
        </li>
        <li>
          <i
            className="fab fa-whatsapp"
            style={{ color: "var(--accent)", marginRight: 8 }}
          ></i>{" "}
          WhatsApp: 0812-3456-7890
        </li>
        <li>
          <i
            className="fas fa-envelope"
            style={{ color: "var(--accent)", marginRight: 8 }}
          ></i>{" "}
          halo@rosterbeton.id
        </li>
        <li>
          <i
            className="fas fa-map-marker-alt"
            style={{ color: "var(--accent)", marginRight: 8 }}
          ></i>{" "}
          Jl. Beton No. 12, Jakarta
        </li>
      </ul>
    </main>
  );
}
