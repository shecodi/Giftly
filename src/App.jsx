import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";
import People from "./components/People";
import GiftPlanner from "./components/GiftPlanner";


function App() {

  const [people, setPeople] = useState([]);
const [gifts, setGifts] = useState([]);

  return (
    <div className="app">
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
        <People people={people} setPeople={setPeople} />
        <GiftPlanner people={people} gifts={gifts} setGifts={setGifts} />
      </main>
    </div>
  );
}

export default App;
