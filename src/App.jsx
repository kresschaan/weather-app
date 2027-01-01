import { useAuth0 } from "@auth0/auth0-react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Landing from "./components/Landing";
import Navigation from "./components/Navigation";

function App() {
  const { isAuthenticated, isLoading, user } = useAuth0();

  return (
    <>
      <Navigation />
      <main className="flex min-h-screen flex-col items-center justify-center pb-[150px] pt-[92px]">
        {isLoading ? (
          <p role="status">Loading...</p>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                isAuthenticated ? <Navigate to="/home" replace /> : <Landing />
              }
            />
            <Route
              path="/home"
              element={
                isAuthenticated ? (
                  <Home user={user} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </main>
    </>
  );
}

export default App;
