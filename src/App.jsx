import { useState, useEffect } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import People from "./components/People";
import GiftPlanner from "./components/GiftPlanner";
import backgroundVideo from "./assets/Background.mp4";


function App() {

  const [people, setPeople] = useState(() => {
    const savedPeople = localStorage.getItem("giftlyPeople");

    return savedPeople ? JSON.parse(savedPeople) : [];
  });
 
  const [gifts, setGifts] = useState(() => {
    const savedGifts = localStorage.getItem("giftlyGifts");
    


    return savedGifts ? JSON.parse(savedGifts) : [];
  });

  useEffect(() => {
    localStorage.setItem("giftlyPeople", JSON.stringify(people));
  }, [people]);

 useEffect(() => {
   localStorage.setItem("giftlyGifts", JSON.stringify(gifts));
 }, [gifts]); 

  return (
    <div className="app">
      <video
        className="background-video"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      >
        <source src={backgroundVideo} type="video/mp4" />
      </video>

      <header className="header">
        <div>
          <span className="logo">Giftly 🎁</span>
          <p>Your Holiday Gift Planner</p>
        </div>

        <div>
          <span>Happy Holidays! ✨</span>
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
