import { useState } from "react";
import "./Dashboard.css";


function Dashboard({ people, gifts }) {

  const [budget, setBudget] = useState(5000);
  const [newBudget, setNewBudget] = useState("");

  const purchasedGifts = gifts.filter(
    (gift) => gift.status === "Purchased",
  ).length;

  const remainingGifts = gifts.length - purchasedGifts;
  const totalGiftCost = gifts.reduce((total, gift) => total + gift.price, 0);

  const remainingBudget = budget - totalGiftCost;

  const budgetPercentage = budget > 0 ? (totalGiftCost / budget) * 100 : 0;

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
        <br />
        <br />
        <p>Total holiday budget</p>
        <p>Total Gift Cost: R{totalGiftCost}</p>
        <p>Remaining Budget: R{remainingBudget}</p>
        {remainingBudget < 0 && (
          <p className="budget-warning">
            ⚠️ You have exceeded your holiday budget!
          </p>
        )}

        <div className="budget-progress">
          <div
            className="budget-progress-fill"
            style={{
              width: `${Math.min(budgetPercentage, 100)}%`,
            }}
          ></div>
        </div>

        <p>{budgetPercentage.toFixed(0)}% of budget allocated</p>
      </div>

      <div className="card gifts-card">
        <h3>Gift List 🎁</h3>
        <h2>{gifts.length}</h2>
        <p>Total gifts</p>

        <p>Purchased: {purchasedGifts}</p>
        <p>Still to buy: {remainingGifts}</p>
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
