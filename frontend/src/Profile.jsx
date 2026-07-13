import { useState, useEffect } from "react";

function Profile() {
  const [user, setUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const createProfile = () => {
    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      name,
      email,
      joined: new Date().toLocaleDateString(),
      totalEntries: 0,
      favoriteMood: "No Mood Yet",
      streak: 0,
    };

    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);

    setName("");
    setEmail("");
  };

  if (!user) {
    return (
      <div
        style={{
          maxWidth: "500px",
          margin: "50px auto",
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#4f46e5" }}>
          Create Profile
        </h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          style={{ width: "100%" }}
          onClick={createProfile}
        >
          Create Profile
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
      }}
    >
      {/* Profile Header */}
      <div
        style={{
          background: "white",
          borderRadius: "25px",
          padding: "40px",
          textAlign: "center",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "120px",
            background: "#4f46e5",
            color: "white",
            borderRadius: "50%",
            margin: "auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "48px",
            fontWeight: "bold",
          }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h1 style={{ marginTop: "20px" }}>
          {user.name}
        </h1>

        <p style={{ color: "gray" }}>
          {user.email}
        </p>

        <p style={{ color: "#666" }}>
          Joined on {user.joined}
        </p>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: "#4f46e5" }}>
            {user.totalEntries}
          </h2>
          <p>Total Entries</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: "#4f46e5" }}>
            {user.favoriteMood}
          </h2>
          <p>Favorite Mood</p>
        </div>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ color: "#4f46e5" }}>
            {user.streak} 🔥
          </h2>
          <p>Day Streak</p>
        </div>
      </div>

      {/* Account Info */}
      <div
        style={{
          background: "white",
          marginTop: "30px",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ color: "#4f46e5" }}>
          Account Information
        </h2>

        <hr />

        <p>
          <strong>Name:</strong> {user.name}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Joined:</strong> {user.joined}
        </p>
      </div>

      {/* Delete Button */}
      <button
        style={{
          width: "100%",
          marginTop: "30px",
          background: "#ef4444",
          padding: "15px",
          border: "none",
          borderRadius: "15px",
          color: "white",
          fontSize: "16px",
          cursor: "pointer",
        }}
        onClick={() => {
          localStorage.removeItem("user");
          setUser(null);
        }}
      >
        🗑 Delete Profile
      </button>
    </div>
  );
}

export default Profile;