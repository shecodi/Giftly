import { useState } from "react";

function Dashboard({ people }) {

  const [budget, setBudget] = useState(5000);
  const [newBudget, setNewBudget] = useState("");

  return (
    <section className="dashboard">
      <div className="card budget-card">
        <h3>My Budget 💰</h3>
        <h2>R{budget}</h2>

        <input
          type="number"
          placeholder="Enter your budget"
          value={newBudget}
          onChange={(event) => setNewBudget(event.target.value)}
        />

        <button
          onClick={() => {
            setBudget(Number(newBudget));
            setNewBudget("");
          }}
        >
          Update Budget
        </button>

        <p>Total holiday budget</p>
      </div>

      <div className="card gifts-card">
        <h3>Gift List 🎁</h3>
        <h2>{people.length}</h2>
        <p>Gifts planned</p>
      </div>

      <div className="card people-card">
        <h3>People ❤️</h3>
        <h2>{people.length}</h2>
        <p>People on your list</p>
      </div>
    </section>
  );
}

export default Dashboard;
