import { useParams, useNavigate } from "react-router-dom";

function RecipeDetail({ recipes }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const recipe = recipes.find((r) => r.id === Number(id));

  if (!recipe) return <h2>Data tidak ditemukan</h2>;

  return (
    <div className="container">
      <button className="btn btn-back" onClick={() => navigate(-1)}>
        ← Kembali
      </button>

      <div className="card">
        <h1>🍳 {recipe.name}</h1>

        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.name}
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "cover",
              borderRadius: "10px",
              marginBottom: "15px",
            }}
          />
        )}

        <h3>🧂 Bahan</h3>
        <ul>
          {recipe.recipe.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <hr />

        <h3>👨‍🍳 Cara Memasak</h3>
        <ol>
          {recipe.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default RecipeDetail;