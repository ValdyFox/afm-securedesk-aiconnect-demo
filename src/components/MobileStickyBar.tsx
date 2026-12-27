import { whatsappLink } from "@/config/site";

export function MobileStickyBar() {
  return (
    <div className="sticky-bar">
      <a href="#book" className="btn btn-primary btn-sm">
        Book check-up
      </a>
      <a
        href={whatsappLink("Hi AFM, I'd like to book a free security check-up.")}
        className="btn btn-secondary btn-sm"
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
    </div>
  );
}
