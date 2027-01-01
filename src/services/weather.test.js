import { describe, expect, it, vi } from "vitest";
import { fetchCurrentWeather } from "./weather";

const payload = {
  name: "Baguio",
  main: { temp: 18.6, pressure: 1015, humidity: 82 },
  weather: [{ main: "Clouds", description: "scattered clouds" }],
};

const stubFetch = (response) => {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

describe("fetchCurrentWeather", () => {
  it("formats the readings for display", async () => {
    stubFetch(Response.json(payload));

    await expect(fetchCurrentWeather("Baguio")).resolves.toMatchObject({
      city: "Baguio",
      temperature: "19°C",
      condition: "Clouds",
      pressure: "1015 hPa",
      humidity: "82%",
    });
  });

  it("encodes the city so it cannot add query parameters", async () => {
    const fetchMock = stubFetch(Response.json(payload));

    await fetchCurrentWeather("Paris&units=imperial");

    const { searchParams } = new URL(fetchMock.mock.calls[0][0]);
    expect(searchParams.get("q")).toBe("Paris&units=imperial");
    expect(searchParams.getAll("units")).toEqual(["metric"]);
  });

  it.each([
    [401, /API key/],
    [404, /No city found/],
    [429, /Too many requests/],
    [500, /unavailable/],
  ])("explains a %i response", async (status, message) => {
    stubFetch(new Response("{}", { status }));
    await expect(fetchCurrentWeather("Nowhere")).rejects.toThrow(message);
  });

  it("explains a network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
    await expect(fetchCurrentWeather("Baguio")).rejects.toThrow(/unavailable/);
  });
});
