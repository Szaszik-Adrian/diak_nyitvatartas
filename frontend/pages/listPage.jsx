import React, { useEffect, useState } from "react";

const BASE_URL = "http://localhost:5000";

export default function Lista() {
  const [students, setStudents] = useState([]);

  async function load() {
    const res = await fetch(`${BASE_URL}/students`);
    const data = await res.json();
    setStudents(data);
  }

  async function handleDelete(id) {
    await fetch(`${BASE_URL}/students/${id}`, {
      method: "DELETE",
    });

    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container">
      <h1 className="oldal-cim">Diákok listája</h1>
      <p className="oldal-alcim">
        1. feladatban minta adat (most már SQL-ből jön)
      </p>

      {/* UGYANAZ A TÁBLÁZAT DESIGN */}
      <div className="table-sajat">
        <table className="table table-bordered table-striped table-hover">
          <thead>
            <tr>
              <th>Azon</th>
              <th>Név</th>
              <th>Születési év</th>
              <th>Osztály</th>
              <th>Település</th>
              <th>Kép</th>
              <th>Művelet</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.birth_year}</td>
                <td>{s.class}</td>
                <td>{s.city}</td>

                <td>
                  {s.image ? (
                    <img
                      src={s.image}
                      alt=""
                      style={{ height: "40px" }}
                    />
                  ) : (
                    <span className="text-muted fst-italic">
                      Nincs kép
                    </span>
                  )}
                </td>

                <td>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(s.id)}
                  >
                    Törlés
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="megjegyzes-doboz">
        <strong>Megjegyzés:</strong> most már SQL adatbázisból jönnek az adatok.
      </div>
    </div>
  );
}