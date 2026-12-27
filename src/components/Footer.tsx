import { Brand } from "./Brand";
import { contact, whatsappLink } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="footer-col">
        <div className="heading">
          <Brand />
        </div>
        {contact.addressLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
      <div className="footer-col">
        <div className="heading">Contact</div>
        <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={whatsappLink("Hi AFM, I have a question about SecureDesk.")} target="_blank" rel="noopener noreferrer">
          WhatsApp us
        </a>
      </div>
      <div className="footer-col">
        <div className="heading">Legal</div>
        <a href="/privacy-policy">Privacy policy</a>
        <span>© {year} AFM SecureDesk</span>
      </div>
    </footer>
  );
}
