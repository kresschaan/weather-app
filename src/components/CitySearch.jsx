import { useState } from "react";

function CitySearch({ onSearch, isLoading }) {
  const [city, setCity] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const query = city.trim();
    if (query) onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="city" className="sr-only">
        City
      </label>
      <input
        type="text"
        id="city"
        name="city"
        className="w-full rounded border p-2"
        placeholder="City"
        autoComplete="address-level2"
        required
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />
      <button
        type="submit"
        className="mt-10 h-12 rounded-[14px] bg-sky-900 px-16 text-white disabled:opacity-60"
        disabled={isLoading}
      >
        {isLoading ? "Loading..." : "Display Weather"}
      </button>
    </form>
  );
}

export default CitySearch;
