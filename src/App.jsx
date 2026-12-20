import { useState, useEffect, useRef } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import People from "./components/People";
import GiftPlanner from "./components/GiftPlanner";
import backgroundVideo from "./assets/Background.mp4";

function App() {
  // People state
  const [people, setPeople] = useState(() => {
    const savedPeople = localStorage.getItem("giftlyPeople");

    return savedPeople ? JSON.parse(savedPeople) : [];
  });

  // Gifts state
  const [gifts, setGifts] = useState(() => {
    const savedGifts = localStorage.getItem("giftlyGifts");

    return savedGifts ? JSON.parse(savedGifts) : [];
  });

  // Background video state
  const [isPlaying, setIsPlaying] = useState(true);

  // Background video reference
  const videoRef = useRef(null);

  // Save people
  useEffect(() => {
    localStorage.setItem("giftlyPeople", JSON.stringify(people));
  }, [people]);

  // Save gifts
  useEffect(() => {
    localStorage.setItem("giftlyGifts", JSON.stringify(gifts));
  }, [gifts]);

async function toggleBackground() {
  const video = videoRef.current;

  if (!video) return;

  if (video.paused) {
    try {
      await video.play();
    } catch (error) {
      console.error("Unable to play background:", error);
    }
  } else {
    video.pause();
  }
}


  return (
    <div className="app">
      <video
        ref={videoRef}
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={backgroundVideo} type="video/mp4" />
      </video>

      <header className="header">
        <div>
          <span className="logo">Giftly 🎁</span>
          <p>Your Holiday Gift Planner</p>
        </div>

        <div className="header-actions">
          <span>Happy Holidays! ✨</span>

          <button className="background-toggle" onClick={toggleBackground}>
            {isPlaying ? "⏸ Pause Background" : "▶ Play Background"}
          </button>
        </div>
      </header>

      <main className="welcome">
        <h1>Make Every Gift Special ❤️</h1>
        <p>Plan gifts, manage your budget, and spread holiday joy.</p>

        <Dashboard people={people} gifts={gifts} />

        <People people={people} setPeople={setPeople} setGifts={setGifts} />

        <GiftPlanner people={people} gifts={gifts} setGifts={setGifts} />
      </main>
    </div>
  );
}

export default App;