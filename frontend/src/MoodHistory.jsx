import axios from "axios";
import { useEffect, useState } from "react";

function MoodHistory() {
  const [moods, setMoods] = useState([]);
  const [search, setSearch] = useState("");

  const getMoods = () => {
    axios
      .get("http://localhost:5000/moods")
      .then((res) => setMoods(res.data));
  };

  useEffect(() => {
    getMoods();
  }, []);

  const deleteMood = async (id) => {
    await axios.delete(`http://localhost:5000/moods/${id}`);
    getMoods();
  };

  const filtered = moods.filter((m) =>
    new Date(m.date).toLocaleDateString().includes(search)
  );

  return (
    <div>
      <h1>Mood History</h1>

      <input
        placeholder="Search by date"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((mood) => (
        <div key={mood._id}>
          <h3>{mood.userName}</h3>
          <p>{mood.mood}</p>
          <p>{mood.note}</p>

          <button onClick={() => deleteMood(mood._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default MoodHistory;