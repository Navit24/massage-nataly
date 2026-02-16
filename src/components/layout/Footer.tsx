import { FaPhone, FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";

const Footer = () => (
  <footer className="border-t border-cream-300 bg-cream-100/50 py-12">
    <div className="mx-auto max-w-4xl px-5">
      <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-right">
        <div>
          <div className="font-semibold text-warm-brown">נטלי ברדה</div>
          <div className="text-sm text-warm-muted">עיסוי מקצועי • צופים</div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="tel:+972548101315"
            className="text-warm-accent hover:underline flex items-center justify-center gap-1"
            aria-label="התקשר"
          >
            <FaPhone className="text-xl" />
          </a>

          <a
            href=" https://wa.me/972548101315?text=אשמח+לשמוע+פרטים+נוספים"
            target="_blank"
            rel="noopener noreferrer"
            className="text-warm-accent hover:underline flex items-center justify-center gap-1"
            aria-label="וואטסאפ"
          >
            {" "}
            <FaWhatsapp className="text-xl" />
          </a>
          <a
            href="
https://instagram.com/natali.barda?igshid=NGExMmI2YTkyZg==
"
            target="_blank"
            rel="noopener noreferrer"
            className="text-warm-accent hover:underline flex items-center justify-center gap-1"
            aria-label="אינסטגרם"
          >
            <FaInstagram className="text-xl" />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100093091603673"
            target="_blank"
            rel="noopener noreferrer"
            className="text-warm-accent hover:underline flex items-center justify-center gap-1"
            aria-label="פייסבוק"
          >
            <FaFacebookF className="text-xl" />
          </a>
        </div>
      </div>
      <p className="mt-8 text-center text-sm text-warm-muted">
        © {new Date().getFullYear()} נטלי ברדה. כל הזכויות שמורות.
      </p>
    </div>
  </footer>
);

export default Footer;
