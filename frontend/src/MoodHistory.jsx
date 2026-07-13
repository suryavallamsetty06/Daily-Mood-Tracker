import axios from "axios";
import { useEffect, useState } from "react";

function MoodHistory() {
  const [moods, setMoods] = useState([]);
  const [search, setSearch] = useState("");

  const moodEmojis = {
    Happy: "😊",
    Sad: "😢",
    Angry: "😡",
    Excited: "🤩",
    Calm: "😌",
  };

  const getMoods = () => {
    axios
      .get("http://localhost:5000/moods")
      .then((res) => setMoods(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getMoods();
  }, []);

  const deleteMood = async (id) => {
    if (window.confirm("Delete this mood entry?")) {
      await axios.delete(
        `http://localhost:5000/moods/${id}`
      );
      getMoods();
    }
  };

  const filtered = moods.filter((m) =>
    new Date(m.date)
      .toLocaleDateString()
      .includes(search)
  );

  return (
    <div className="container">
      <div className="history-header">
        <h1>📖 Mood History</h1>

        <input
          className="search-box"
          placeholder="Search by date (dd/mm/yyyy)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-history">
          <h2>No mood entries found 😔</h2>
        </div>
      ) : (
        filtered.map((mood) => (
          <div
            className="history-card"
            key={mood._id}
          >
            <div className="history-top">
              <h2>
                {moodEmojis[mood.mood]} {mood.mood}
              </h2>

              <span>
                {new Date(
                  mood.date
                ).toLocaleDateString()}
              </span>
            </div>

            <p className="history-note">
              {mood.note}
            </p>

            <button
              className="delete-btn"
              onClick={() =>
                deleteMood(mood._id)
              }
            >
              🗑 Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default MoodHistory;