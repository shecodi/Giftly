function Dashboard() {
  return (
    <section className="dashboard">
      <div className="card budget-card">
        <h3>My Budget 💰</h3>
        <h2>R5,000</h2>
        <p>Total holiday budget</p>
      </div>

      <div className="card gifts-card">
        <h3>Gift List 🎁</h3>
        <h2>0</h2>
        <p>Gifts planned</p>
      </div>

      <div className="card people-card">
        <h3>People ❤️</h3>
        <h2>0</h2>
        <p>People on your list</p>
      </div>
    </section>
  );
}

export default Dashboard;