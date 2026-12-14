
import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [toys, setToys] = useState([]);

  // GET: Fetch all toys when the app loads
  useEffect(() => {
    fetch("http://localhost:3001/toys")
      .then((res) => res.json())
      .then((data) => setToys(data));
  }, []);

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  // POST: Add a new toy
  function handleAddToy(newToy) {
    fetch("http://localhost:3001/toys", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newToy),
    })
      .then((res) => res.json())
      .then((data) => {
        setToys((toys) => [...toys, data]);
      });
  }

  // PATCH: Increase toy likes
  function handleLikeToy(toy) {
    const updatedLikes = toy.likes + 1;

    fetch(`http://localhost:3001/toys/${toy.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        likes: updatedLikes,
      }),
    }).then(() => {
      setToys((toys) =>
        toys.map((t) =>
          t.id === toy.id
            ? { ...t, likes: updatedLikes }
            : t
        )
      );
    });
  }

  // DELETE: Remove a toy
  function handleDeleteToy(id) {
    fetch(`http://localhost:3001/toys/${id}`, {
      method: "DELETE",
    }).then(() => {
      setToys((toys) =>
        toys.filter((toy) => toy.id !== id)
      );
    });
  }

  return (
    <>
      <Header />

      {showForm && (
        <ToyForm onAddToy={handleAddToy} />
      )}

      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>

      <ToyContainer
        toys={toys}
        onLike={handleLikeToy}
        onDelete={handleDeleteToy}
      />
    </>
  );
}

export default App;
