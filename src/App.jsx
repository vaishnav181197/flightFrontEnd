import { useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function App() {
  const [origin, setOrigin] = useState("SYD");
  const [destination, setDestination] = useState("MEL");
  const [data, setData] = useState(null);

  const fetchData = async () => {
    const res = await axios.get(`http://127.0.0.1:8000/flights/?origin=${origin}&destination=${destination}`);
    setData(res.data);
  };

  return (
    <div className="p-4">
      <h1>✈ Airline Demand Trends (AviationStack)</h1>
      <input value={origin} onChange={e => setOrigin(e.target.value)} placeholder="Origin (IATA)" />
      <input value={destination} onChange={e => setDestination(e.target.value)} placeholder="Destination (IATA)" />
      <button onClick={fetchData}>Fetch Data</button>

      {data && !data.error && (
        <>
          <h3>Summary</h3>
          <p>Total Flights: {data.summary.total_flights}</p>
          <p>Days Tracked: {data.summary.days_tracked}</p>
          <p>Busiest Day: {data.summary.busiest_day}</p>

          <h3>Flights Per Day</h3>
          <BarChart width={500} height={300} data={Object.entries(data.trends).map(([date, count]) => ({date, count}))}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>

          <h3>Sample Flights</h3>
          <ul>
            {data.sample.map((f, i) => (
              <li key={i}>{f.date} - {f.airline} ({f.flight_no})</li>
            ))}
          </ul>
        </>
      )}

      {data && data.error && <p>{data.error}</p>}
    </div>
  );
}

export default App;
