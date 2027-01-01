import { Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

function AuthProvider({ children }) {
  const navigate = useNavigate();
  const domain = import.meta.env.VITE_AUTH0_DOMAIN;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT;

  if (!domain || !clientId) {
    return (
      <p role="alert" className="p-8">
        Auth0 is not configured. Copy .env.example to .env and set
        VITE_AUTH0_DOMAIN and VITE_AUTH0_CLIENT.
      </p>
    );
  }

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{ redirect_uri: window.location.origin }}
      onRedirectCallback={(appState) =>
        navigate(appState?.returnTo ?? "/home", { replace: true })
      }
    >
      {children}
    </Auth0Provider>
  );
}

export default AuthProvider;
