import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditRecipe({ recipes, updateRecipe }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const data = recipes.find((r) => r.id === Number(id));

  if (!data) return <h2>Data tidak ditemukan</h2>;

  const [name, setName] = useState(data.name);
  const [recipe, setRecipe] = useState(data.recipe.join("\n"));
  const [steps, setSteps] = useState(data.steps.join("\n"));

  const handleSubmit = (e) => {
    e.preventDefault();

    updateRecipe({
      id: data.id,
      name,
      recipe: recipe.split("\n").filter((i) => i.trim() !== ""),
      steps: steps.split("\n").filter((i) => i.trim() !== ""),
      image: data.image,
    });

    navigate("/recipes");
  };

  return (
    <div className="container">
      <button className="btn btn-back" onClick={() => navigate(-1)}>
        ← Kembali
      </button>

      <div className="form">
        <form onSubmit={handleSubmit}>
          <input value={name} onChange={(e) => setName(e.target.value)} />

          <textarea
            value={recipe}
            onChange={(e) => setRecipe(e.target.value)}
          />

          <textarea
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
          />

          <button className="btn">Simpan</button>
        </form>
      </div>
    </div>
  );
}

export default EditRecipe;