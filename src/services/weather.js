const ENDPOINT = "https://api.openweathermap.org/data/2.5/weather";

const ERROR_MESSAGES = {
  401: "The weather service rejected the API key.",
  404: "No city found with that name. Check the spelling and try again.",
  429: "Too many requests to the weather service. Try again in a minute.",
};

const FALLBACK_MESSAGE =
  "The weather service is unavailable. Please try again later.";

export async function fetchCurrentWeather(city) {
  const query = new URLSearchParams({
    q: city,
    units: "metric",
    appid: import.meta.env.VITE_OPEN_APIKEY ?? "",
  });

  let response;
  try {
    response = await fetch(`${ENDPOINT}?${query}`);
  } catch (cause) {
    throw new Error(FALLBACK_MESSAGE, { cause });
  }

  if (!response.ok) {
    throw new Error(ERROR_MESSAGES[response.status] ?? FALLBACK_MESSAGE);
  }

  const { name, main, weather } = await response.json();

  return {
    city: name,
    date: new Date().toLocaleDateString(),
    temperature: `${Math.round(main.temp)}°C`,
    description: weather[0].description,
    condition: weather[0].main,
    pressure: `${main.pressure} hPa`,
    humidity: `${main.humidity}%`,
  };
}
