import axios from "axios";
import { useState } from "react";

function AddMood() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const moods = [
    { name: "Happy", emoji: "😊" },
    { name: "Sad", emoji: "😢" },
    { name: "Angry", emoji: "😡" },
    { name: "Excited", emoji: "🤩" },
    { name: "Calm", emoji: "😌" },
  ];

  const saveMood = async () => {
    if (!mood || !note) {
      alert("Please select a mood and write a note.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/moods", {
        mood,
        note,
        date,
      });

      alert("Mood Saved!");

      setMood("");
      setNote("");
      setDate(new Date().toISOString().split("T")[0]);
    } catch (error) {
      console.log(error);
      alert("Failed to save mood.");
    }
  };

  return (
    <div className="container">
      <div className="add-mood-container">
        <h1>How are you feeling today?</h1>
        <p className="subtitle">
          Tap an emoji to record your mood.
        </p>

        <label>Select Your Mood</label>

        <div className="emoji-container">
          {moods.map((item) => (
            <button
              key={item.name}
              className={
                mood === item.name
                  ? "emoji-btn selected"
                  : "emoji-btn"
              }
              onClick={() => setMood(item.name)}
            >
              <span>{item.emoji}</span>
              <p>{item.name}</p>
            </button>
          ))}
        </div>

        {mood && (
          <h3 className="selected-text">
            Selected Mood: {mood}
          </h3>
        )}

        <label>Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Daily Reflection</label>

        <textarea
          placeholder="How was your day?"
          value={note}
          maxLength={300}
          onChange={(e) => setNote(e.target.value)}
        />

        <small>{note.length}/300 characters</small>

        <button
          className="save-button"
          onClick={saveMood}
        >
          Save Mood
        </button>
      </div>
    </div>
  );
}

export default AddMood;