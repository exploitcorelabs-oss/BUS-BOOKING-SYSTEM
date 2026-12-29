import Link from "next/link";

export function Header() {
  return (
    <header className="header">
      <div className="container" style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <Link href="/" className="brand"><img src="/safaripass-logo.svg" alt="SafariPass" className="brand-mark" /><span>Safari<span>Pass</span></span></Link>
        <nav className="nav">
          <Link href="/routes">Routes</Link>
          <Link href="/routes">Find a trip</Link>
          <Link href="/track-parcel">Track parcel</Link>
          <Link href="/my-tickets">My tickets</Link>
          <Link href="/operators">Operators</Link>
          <Link href="/support">Help</Link>
          <Link href="/routes" className="nav-cta">Book now</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div><Link href="/" className="brand"><img src="/safaripass-logo.svg" alt="SafariPass" className="brand-mark" /><span>Safari<span>Pass</span></span></Link><p>Making cross-country coach travel simple, transparent and dependable across Tanzania.</p></div>
          <div><h4>Explore</h4><Link href="/routes">Find a trip</Link><Link href="/operators">Our operators</Link><Link href="/my-tickets">My tickets</Link></div>
          <div><h4>Support</h4><Link href="/support">Help center</Link><Link href="/support">Contact us</Link><Link href="/about">About SafariPass</Link></div>
          <div><h4>Legal</h4><Link href="/terms">Terms & conditions</Link><Link href="/privacy">Privacy policy</Link></div>
        </div>
        <div className="copyright"><span>© 2026 SafariPass. All rights reserved.</span><span>Made for better journeys.</span></div>
      </div>
    </footer>
  );
}
