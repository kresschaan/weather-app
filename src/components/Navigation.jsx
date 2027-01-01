import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";
import NavLinks from "./NavLinks";

function Navigation() {
  const { isAuthenticated } = useAuth0();

  return (
    <header className="fixed top-0 z-30 flex w-full justify-between bg-slate-700 p-8">
      <h1 className="text-xl font-bold text-white">
        <Link to="/">Weather Forecast</Link>
      </h1>
      {isAuthenticated && <NavLinks />}
    </header>
  );
}

export default Navigation;
