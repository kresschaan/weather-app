import { useAuth0 } from "@auth0/auth0-react";

function Landing() {
  const { error, loginWithRedirect } = useAuth0();

  return (
    <div className="mx-20 xl:mx-10">
      <h2 className="pb-2 text-xl">
        Welcome to the weather forecast web application. Please log in with your
        GitHub account to view the weather in your city.
      </h2>
      {error && (
        <p role="alert" className="mt-4 text-red-800">
          Sign in failed: {error.message}
        </p>
      )}
      <button
        type="button"
        className="mt-10 h-12 rounded-[14px] bg-sky-900 px-16 text-white"
        onClick={() => loginWithRedirect()}
      >
        Login
      </button>
    </div>
  );
}

export default Landing;
