const ROWS = [
  ["Date", "date"],
  ["Temperature", "temperature"],
  ["Description", "description"],
  ["Main", "condition"],
  ["Pressure", "pressure"],
  ["Humidity", "humidity"],
];

// Stacked header/value rows on small screens, one wide row from md upwards, so
// every reading stays visible without horizontal scrolling.
function WeatherTable({ weather }) {
  return (
    <section className="mt-8" aria-labelledby="weather-heading">
      <h3 id="weather-heading" className="mb-4 text-center text-lg">
        Current weather in {weather.city}
      </h3>
      <dl className="flex flex-col border border-gray-200 md:flex-row">
        {ROWS.map(([label, key]) => (
          <div
            key={key}
            className="flex border-b last:border-b-0 md:flex-col md:border-b-0 md:border-r md:text-center md:last:border-r-0"
          >
            <dt className="w-32 bg-gray-100 px-4 py-2 font-bold md:w-auto">
              {label}
            </dt>
            <dd className="flex-1 bg-gray-50 px-4 py-2">{weather[key]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default WeatherTable;
