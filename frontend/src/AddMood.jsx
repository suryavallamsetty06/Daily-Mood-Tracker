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

      alert("Mood Saved Successfully! 🎉");

      setMood("");
      setNote("");
      setDate(
        new Date().toISOString().split("T")[0]
      );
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

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(5, 1fr)",
            gap: "20px",
            marginTop: "30px",
            marginBottom: "30px",
          }}
        >
          {moods.map((item) => (
            <button
              type="button"
              key={item.name}
              onClick={() =>
                setMood(item.name)
              }
              style={{
                background:
                  mood === item.name
                    ? "#eef2ff"
                    : "white",

                border:
                  mood === item.name
                    ? "3px solid #4f46e5"
                    : "2px solid #e5e7eb",

                borderRadius: "20px",
                padding: "20px 10px",
                cursor: "pointer",
                minHeight: "120px",

                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",

                boxShadow:
                  mood === item.name
                    ? "0px 0px 20px rgba(79,70,229,0.25)"
                    : "none",

                transform:
                  mood === item.name
                    ? "scale(1.05)"
                    : "scale(1)",

                transition:
                  "all 0.3s ease",
              }}
            >
              <span
                style={{
                  fontSize: "42px",
                  marginBottom: "10px",
                }}
              >
                {item.emoji}
              </span>

              <span
                style={{
                  color:
                    mood === item.name
                      ? "#4f46e5"
                      : "#444",

                  fontWeight: "600",
                  fontSize: "14px",
                }}
              >
                {item.name}
              </span>
            </button>
          ))}
        </div>

        {mood && (
          <div
            style={{
              background: "#eef2ff",
              color: "#4f46e5",
              padding: "12px",
              borderRadius: "12px",
              textAlign: "center",
              marginBottom: "20px",
              fontWeight: "600",
            }}
          >
            {
              moods.find(
                (m) => m.name === mood
              )?.emoji
            }{" "}
            You're feeling <b>{mood}</b>{" "}
            today
          </div>
        )}

        <label>Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
        />

        <label>Daily Reflection</label>

        <textarea
          placeholder="How was your day today?"
          value={note}
          maxLength={300}
          onChange={(e) =>
            setNote(e.target.value)
          }
        />

        <small>
          {note.length}/300 characters
        </small>

        <button
          className="save-button"
          onClick={saveMood}
        >
          💾 Save Mood
        </button>
      </div>
    </div>
  );
}

export default AddMood;