import { useState } from "react";
import "./People.css";


function People({ people, setPeople, setGifts }) {
  const [name, setName] = useState("");
  const [relationship, setRelationship] = useState("");

  function addPerson(event) {
    event.preventDefault();

    if (name.trim() === "" || relationship.trim() === "") {
      alert("Please enter a name and relationship.");
      return;
    }

    const newPerson = {
      id: Date.now(),
      name: name,
      relationship: relationship
    };

    setPeople((currentPeople) => [...currentPeople, newPerson]);

    setName("");
    setRelationship("");
  }

function removePerson(id) {
  const confirmed = window.confirm(
    "Are you sure you want to remove this person and all their gifts?"
  );

  if (!confirmed) {
    return;
  }

  setPeople((currentPeople) =>
    currentPeople.filter((person) => person.id !== id)
  );

  setGifts((currentGifts) =>
    currentGifts.filter((gift) => Number(gift.personId) !== id)
  );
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
        {people.length === 0 && (
          <p className="empty-state">
            🎄 No people added yet. Add someone special to get started!
          </p>
        )}

        {people.map((person) => (
          <div className="person-card" key={person.id}>
            <h3>{person.name}</h3>
            <p>{person.relationship}</p>

            <button onClick={() => removePerson(person.id)}>Remove</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default People;