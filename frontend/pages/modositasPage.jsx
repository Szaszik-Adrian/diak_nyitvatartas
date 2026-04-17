import React, { useEffect, useState } from "react";

const BASE_URL = "http://localhost:5000";

export default function Modositas() {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState(null);

  /* =========================
     ADAT BETÖLTÉS
  ========================= */
  async function load() {
    const res = await fetch(`${BASE_URL}/students`);
    const data = await res.json();
    setStudents(data);
  }

  useEffect(() => {
    load();
  }, []);

  /* =========================
     KIVÁLASZTÁS
  ========================= */
  function handleSelect(id) {
    setSelectedId(id);

    const student = students.find((s) => s.id == id);

    if (student) {
      setForm({ ...student });
    }
  }

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  /* =========================
     MENTÉS (PUT)
  ========================= */
  async function handleSave() {
    await fetch(`${BASE_URL}/students/${selectedId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Sikeres módosítás!");
    setForm(null);
    setSelectedId("");
    load();
  }

  return (
    <div className="container">
      <h1 className="oldal-cim">Osztály módosítása</h1>
      <p className="oldal-alcim">
        1. feladat: reszponzív felület + SQL módosítás
      </p>

      {/* =========================
          DIÁK KIVÁLASZTÁS
      ========================= */}
      <form className="urlap-keret mx-auto">
        <div className="mb-3">
          <label className="form-label">Diák kiválasztása</label>

          <select
            className="form-select"
            value={selectedId}
            onChange={(e) => handleSelect(e.target.value)}
          >
            <option value="">Válasszon…</option>

            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* =========================
            MÓDOSÍTÓ FORM
        ========================= */}
        {form && (
          <>
            <div className="mb-2">
              <label className="form-label">Név</label>
              <input
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Születési év</label>
              <input
                className="form-control"
                name="birth_year"
                value={form.birth_year}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Osztály</label>
              <input
                className="form-control"
                name="class"
                value={form.class}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Település</label>
              <input
                className="form-control"
                name="city"
                value={form.city}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Kép</label>
              <input
                className="form-control"
                name="image"
                value={form.image || ""}
                onChange={handleChange}
              />
            </div>

            <div className="d-grid mb-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSave}
              >
                Mentés
              </button>
            </div>
          </>
        )}
      </form>

      <div className="megjegyzes-doboz">
        <strong>Megjegyzés:</strong> a módosítás SQL adatbázisban történik
        (PUT request).
      </div>
    </div>
  );
}