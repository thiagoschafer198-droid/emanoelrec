import Link from "next/link";
import Nav from "./nav";

export default function Header() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="grid gap-4">
          <Link href="/" className="brand-link">
            <span className="brand-mark">PT</span>
            <span className="brand-copy">
              <small>PulseTrack</small>
              <strong>Curriculos</strong>
            </span>
          </Link>
          <div className="header-note">
            <strong>Ritmo forte e cards de desempenho.</strong>
            <p>Acoes com linguagem de acompanhamento.</p>
          </div>
        </div>
        <Nav />
      </div>
    </header>
  );
}
