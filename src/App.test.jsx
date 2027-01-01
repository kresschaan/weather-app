import { useAuth0 } from "@auth0/auth0-react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { fetchCurrentWeather } from "./services/weather";

vi.mock("@auth0/auth0-react", () => ({ useAuth0: vi.fn() }));
vi.mock("./services/weather", () => ({ fetchCurrentWeather: vi.fn() }));

const signedIn = {
  isAuthenticated: true,
  isLoading: false,
  user: { name: "Sam Rivera", nickname: "samrivera" },
  logout: vi.fn(),
};

const renderAt = (path, auth) => {
  useAuth0.mockReturnValue(auth);
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  return userEvent.setup();
};

const search = async (user, city) => {
  await user.clear(screen.getByLabelText("City"));
  await user.type(screen.getByLabelText("City"), `${city}{Enter}`);
};

describe("App", () => {
  beforeEach(() => fetchCurrentWeather.mockReset());

  it("sends signed-out visitors from /home to the login page", async () => {
    const loginWithRedirect = vi.fn();
    const user = renderAt("/home", {
      isAuthenticated: false,
      isLoading: false,
      loginWithRedirect,
    });

    expect(screen.queryByLabelText("City")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Login" }));
    expect(loginWithRedirect).toHaveBeenCalledOnce();
  });

  it("does not show the login page while the session is loading", () => {
    renderAt("/home", { isAuthenticated: false, isLoading: true });

    expect(screen.getByRole("status")).toHaveTextContent("Loading");
    expect(screen.queryByRole("button", { name: "Login" })).toBeNull();
  });

  it("recovers from a failed search and allows another one", async () => {
    fetchCurrentWeather
      .mockRejectedValueOnce(new Error("No city found"))
      .mockResolvedValueOnce({ city: "Baguio", temperature: "19°C" });
    const user = renderAt("/home", signedIn);

    await search(user, "Bagiuo");
    expect(await screen.findByText("No city found")).toBeInTheDocument();

    await search(user, "Baguio");
    expect(await screen.findByText("19°C")).toBeInTheDocument();
    expect(screen.queryByText("No city found")).not.toBeInTheDocument();
    expect(screen.getByLabelText("City")).toBeInTheDocument();
  });
});
