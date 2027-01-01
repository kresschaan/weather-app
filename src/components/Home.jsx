import { useState } from "react";
import { fetchCurrentWeather } from "../services/weather";
import CitySearch from "./CitySearch";
import WeatherTable from "./WeatherTable";

function Home({ user }) {
  const [weather, setWeather] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (city) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      setWeather(await fetchCurrentWeather(city));
    } catch (error) {
      setWeather(null);
      setErrorMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-center px-4">
      <h2 className="mb-4 text-lg">{user.name}</h2>
      {user.nickname && (
        <a
          className="mb-6 text-lg underline"
          href={`https://github.com/${encodeURIComponent(user.nickname)}`}
        >
          github.com/{user.nickname}
        </a>
      )}

      <CitySearch onSearch={handleSearch} isLoading={isLoading} />

      <div aria-live="polite" className="max-w-full">
        {errorMessage && <p className="mt-8 text-red-800">{errorMessage}</p>}
        {weather && <WeatherTable weather={weather} />}
      </div>
    </div>
  );
}

export default Home;
