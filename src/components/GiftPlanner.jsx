import { useState } from "react";
import "./GiftPlanner.css";

function GiftPlanner({ people, gifts, setGifts }) {

const [giftName, setGiftName] = useState("");
const [price, setPrice] = useState("");
const [selectedPerson, setSelectedPerson] = useState("");
const totalGiftCost = gifts.reduce((total, gift) => total + gift.price, 0);
const [manualLocation, setManualLocation] = useState("");



function addGift(event) {
  event.preventDefault();

  if (giftName.trim() === "") {
    alert("Please enter a gift name.");
    return;
  }

  if (price.trim() === "" || Number(price) < 0) {
    alert("Please enter a valid gift price.");
    return;
  }

  if (selectedPerson === "") {
    alert("Please select a person.");
    return;
  }

  const newGift = {
    id: Date.now(),
    name: giftName,
    price: Number(price),
    personId: selectedPerson,
    status: "Planned",
  };

  setGifts((currentGifts) => [...currentGifts, newGift]);

  setGiftName("");
  setPrice("");
  setSelectedPerson("");
}

function markAsPurchased(id) {
  setGifts((currentGifts) =>
    currentGifts.map((gift) =>
      gift.id === id ? { ...gift, status: "Purchased" } : gift,
    ),
  );
}


function removeGift(id) {
  setGifts((currentGifts) => currentGifts.filter((gift) => gift.id !== id));
}

function findNearbyShops(giftName) {
  if (manualLocation.trim() !== "") {
    openShopSearch(giftName, manualLocation.trim());
    return;
  }

  if (!navigator.geolocation) {
    alert("Please enter your city or suburb manually.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      openShopSearch(giftName, `${latitude},${longitude}`);
    },
    () => {
      alert("Location unavailable. Please enter your city or suburb manually.");
    },
    {
      timeout: 10000,
      enableHighAccuracy: false,
    },
  );
}


function openShopSearch(giftName, location) {
  const query = encodeURIComponent(`${giftName} shops near ${location}`);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  window.location.assign(mapsUrl);
}


  return (
    <section className="gift-planner">
      <h2>My Gift Planner 🎁</h2>
      <p>Plan something special for your loved ones.</p>

      <div className="location-section">
        <label htmlFor="shopping-location">
          📍 Your Shopping Location (Optional)
        </label>

        <input
          id="shopping-location"
          type="text"
          placeholder="Enter your city or suburb"
          value={manualLocation}
          onChange={(event) => setManualLocation(event.target.value)}
        />

        <p>
          Enter your city or suburb, then click "Find Nearby Shops" on any gift
          card. Leave this field empty to use your device's location with your
          permission. Your search location will be shared with Google Maps.
        </p>
      </div>

      <form onSubmit={addGift}>
        <input
          type="text"
          placeholder="Gift name"
          value={giftName}
          onChange={(event) => setGiftName(event.target.value)}
        />

        <input
          type="number"
          placeholder="Gift price (R)"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />

        <select
          value={selectedPerson}
          onChange={(event) => setSelectedPerson(event.target.value)}
        >
          <option value="">Select a person</option>

          {people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>

        <button type="submit">Add Gift +</button>
      </form>

      <div className="gift-list">
        {gifts.length === 0 && (
          <p className="empty-state">
            🎁 No gifts planned yet. Let's make someone's holiday special!
          </p>
        )}

        {gifts.map((gift) => (
          <div className="gift-card" key={gift.id}>
            <h3>{gift.name}</h3>
            <p>
              For:{" "}
              {
                people.find((person) => person.id === Number(gift.personId))
                  ?.name
              }
            </p>
            <p>Price: R{gift.price}</p>
            <p className={`gift-status ${gift.status.toLowerCase()}`}>
              {gift.status}
            </p>
            {gift.status === "Planned" && (
              <button
                className="purchase-button"
                onClick={() => markAsPurchased(gift.id)}
              >
                Mark as Purchased
              </button>
            )}

            <button
              className="find-shops-button"
              onClick={() => findNearbyShops(gift.name)}
            >
              📍 Find Nearby Shops
            </button>

            <button
              className="remove-gift-button"
              onClick={() => removeGift(gift.id)}
            >
              Remove Gift
            </button>
          </div>
        ))}
        <div className="gift-summary">
          <h3>Total Gift Cost: R{totalGiftCost}</h3>
        </div>
      </div>
    </section>
  );
}

export default GiftPlanner;
