import React, { useState } from "react";

const BASE_URL = "http://localhost:5000";

export default function UjDiak() {
  const [form, setForm] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSave() {
    await fetch(`${BASE_URL}/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Mentve!");
  }

  return (
    <div className="container">
      <h1 className="oldal-cim">Új diák felvétele</h1>

      {/* UGYANAZ A FORM STRUKTÚRA */}
      <form className="urlap-keret mx-auto">
        <input
          name="name"
          className="form-control mb-2"
          placeholder="Név"
          onChange={handleChange}
        />

        <input
          name="birth_year"
          className="form-control mb-2"
          placeholder="Születési év"
          onChange={handleChange}
        />

        <input
          name="class"
          className="form-control mb-2"
          placeholder="Osztály"
          onChange={handleChange}
        />

        <input
          name="city"
          className="form-control mb-2"
          placeholder="Település"
          onChange={handleChange}
        />

        <input
          name="image"
          className="form-control mb-2"
          placeholder="Kép"
          onChange={handleChange}
        />

        <div className="d-grid mb-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSave}
          >
            Mentés
          </button>
        </div>
      </form>

      <div className="megjegyzes-doboz">
        <strong>Megjegyzés:</strong> SQL adatbázisba ment.
      </div>
    </div>
  );
}