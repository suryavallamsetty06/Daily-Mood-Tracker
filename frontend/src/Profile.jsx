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
  };

  if (!user) {
    return (
      <div className="container">
        <h1>Create Profile</h1>

        <div className="profile-card">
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

          <button onClick={createProfile}>
            Create Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>My Profile</h1>

      <div className="profile-card">
        <div className="profile-image">👤</div>

        <h2>{user.name}</h2>
        <p>{user.email}</p>

        <div className="profile-info">
          <div className="info-box">
            <h3>{user.totalEntries}</h3>
            <p>Total Entries</p>
          </div>

          <div className="info-box">
            <h3>{user.favoriteMood}</h3>
            <p>Favorite Mood</p>
          </div>

          <div className="info-box">
            <h3>{user.streak} 🔥</h3>
            <p>Day Streak</p>
          </div>
        </div>

        <p>
          <strong>Joined:</strong> {user.joined}
        </p>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            setUser(null);
          }}
        >
          Delete Profile
        </button>
      </div>
    </div>
  );
}

export default Profile;