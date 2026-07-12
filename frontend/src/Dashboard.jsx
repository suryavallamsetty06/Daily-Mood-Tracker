import axios from "axios";
import { useEffect, useState } from "react";
import MoodCard from "./MoodCard";

function Dashboard() {
  const [moods, setMoods] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/moods")
      .then((res) => setMoods(res.data))
      .catch((err) => console.log(err));
  }, []);

  const latestMood =
    moods.length > 0 ? moods[0].mood : "No Mood Recorded";

  return (
    <div className="container">
      <h1>🌤️ Daily Mood Dashboard</h1>

      <p className="welcome-text">
        Welcome back! Track your emotions and reflect on your journey.
      </p>

      <div className="stats">
        <div className="stat-card">
          <h2>{moods.length}</h2>
          <p>Total Entries</p>
        </div>

        <div className="stat-card">
          <h2>{latestMood}</h2>
          <p>Latest Mood</p>
        </div>

        <div className="stat-card">
          <h2>🔥 0</h2>
          <p>Current Streak</p>
        </div>
      </div>

      <h2 style={{ marginTop: "40px" }}>Recent Entries</h2>

      {moods.length === 0 ? (
        <p>No mood entries yet. Add your first mood!</p>
      ) : (
        moods.slice(0, 3).map((mood) => (
          <MoodCard key={mood._id} mood={mood} />
        ))
      )}
    </div>
  );
}

export default Dashboard;