import { useState } from "react";
import { Link } from "react-router-dom";

function Recipes({ recipes, addRecipe, deleteRecipe }) {
  const [name, setName] = useState("");
  const [recipe, setRecipe] = useState("");
  const [steps, setSteps] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !recipe || !steps) {
      alert("Semua field wajib diisi!");
      return;
    }

    addRecipe({
      name,
      recipe: recipe.split("\n").filter((i) => i.trim() !== ""),
      steps: steps.split("\n").filter((i) => i.trim() !== ""),
      image,
    });

    setName("");
    setRecipe("");
    setSteps("");
    setImage(null);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="container">
      <h1>🍳 Recipe Notes</h1>

      {/* FORM */}
      <div className="form">
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Nama Makanan"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Resep (1 bahan per baris)"
            value={recipe}
            onChange={(e) => setRecipe(e.target.value)}
          />

          <textarea
            placeholder="Cara Memasak (1 langkah per baris)"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
          />

          <input type="file" accept="image/*" onChange={handleImage} />

          <button className="btn">Tambah</button>
        </form>
      </div>

      {/* LIST */}
      {recipes.length === 0 ? (
        <p>Belum ada resep 😢</p>
      ) : (
        recipes.map((r) => (
          <div className="card" key={r.id}>
            <h3>{r.name}</h3>

            {r.image && (
              <img
                src={r.image}
                alt={r.name}
                style={{
                  width: "100%",
                  maxHeight: "200px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
            )}

            <div className="actions">
              <Link to={`/recipes/${r.id}`}>
                <button className="btn btn-detail">Detail</button>
              </Link>

              <Link to={`/recipes/edit/${r.id}`}>
                <button className="btn">Edit</button>
              </Link>

              <button
                className="btn btn-delete"
                onClick={() => deleteRecipe(r.id)}
              >
                Hapus
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Recipes;