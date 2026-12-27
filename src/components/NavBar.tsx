import { Brand } from "./Brand";

export function NavBar() {
  return (
    <nav>
      <div className="brand">
        <Brand />
      </div>
      <div className="nav-cta">
        <a href="#book" className="btn btn-primary btn-sm">
          Book a free check-up
        </a>
      </div>
    </nav>
  );
}
