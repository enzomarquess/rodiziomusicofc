// Navbar.tsx
// Menu fixo no topo com links para Home, Sobre e Contato
import Link from 'next/link';

const Navbar = () => (
  <nav className="navbar">
    <div className="navbar__logo">RodizosMusic</div>
    <ul className="navbar__links">
      <li><Link href="/">Home</Link></li>
      <li><Link href="/about">Sobre</Link></li>
      <li><Link href="/contact">Contato</Link></li>
    </ul>
  </nav>
);

export default Navbar;
