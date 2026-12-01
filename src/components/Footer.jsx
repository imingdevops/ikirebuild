import "./Footer.css";
import Wa from "../assets/svg/wa.svg";

export default function Footer() {
  const year = new Date().getFullYear();
  const myNumb = "+6287773523901";
  const whatsappNumb = myNumb.replace("+", "");

  return (
    <footer className="site-footer">
      <div className="footer-bottom">
        <p className="copyright">
          © {year} <span className="brand">Syroster</span>. Semua hak
          dilindungi.
        </p>

        <a
          className="footer-wa"
          href={`https://wa.me/${whatsappNumb}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Hubungi kami via WhatsApp"
        >
          <img className="wa" src={Wa} alt="WhatsApp" />
          <span>Hubungi Kami</span>
        </a>
      </div>
    </footer>
  );
}
