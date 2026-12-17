import { useState } from "react";

function People() {
  const [name, setName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [people, setPeople] = useState([]);

  function addPerson(event) {
    event.preventDefault();

    const newPerson = {
      id: Date.now(),
      name: name,
      relationship: relationship,
    };

    setPeople([...people, newPerson]);

    setName("");
    setRelationship("");
  }

  return (
    <section className="people-section">
      <h2>My People ❤️</h2>
      <p>Add the special people on your gift list.</p>

      <form onSubmit={addPerson}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          type="text"
          placeholder="Relationship (e.g. Mom)"
          value={relationship}
          onChange={(event) => setRelationship(event.target.value)}
        />

        <button type="submit">Add Person +</button>
      </form>

      <div>
        {people.map((person) => (
          <div className="person-card" key={person.id}>
            <h3>{person.name}</h3>
            <p>{person.relationship}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default People;