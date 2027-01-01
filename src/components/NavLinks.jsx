import { useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";

const ITEM_CLASS = "font-semibold text-white hover:text-slate-300";

function NavLinks() {
  const { logout } = useAuth0();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () =>
    logout({ logoutParams: { returnTo: window.location.origin } });

  return (
    <nav aria-label="Main">
      <button
        type="button"
        className={`relative -mt-2 h-10 w-10 md:hidden ${isMenuOpen ? "open" : ""}`}
        aria-expanded={isMenuOpen}
        aria-controls="nav-links"
        aria-label="Menu"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <span className="hamburger-top"></span>
        <span className="hamburger-middle"></span>
        <span className="hamburger-bottom"></span>
      </button>

      <div
        id="nav-links"
        className={`${isMenuOpen ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col items-center gap-4 bg-slate-700 p-8 md:static md:flex md:w-auto md:flex-row md:gap-5 md:p-0`}
      >
        <Link
          to="/home"
          className={ITEM_CLASS}
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </Link>
        <button type="button" className={ITEM_CLASS} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default NavLinks;
