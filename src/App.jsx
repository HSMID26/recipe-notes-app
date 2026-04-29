import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import EditRecipe from "./pages/EditRecipe";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem("recipes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (recipe) => {
    setRecipes([
      ...recipes,
      {
        ...recipe,
        id: Date.now(),
      },
    ]);
  };

  const deleteRecipe = (id) => {
    setRecipes(recipes.filter((r) => r.id !== id));
  };

  const updateRecipe = (updatedRecipe) => {
    setRecipes(
      recipes.map((r) =>
        r.id === updatedRecipe.id ? updatedRecipe : r
      )
    );
  };

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/recipes"
          element={
            <Recipes
              recipes={recipes}
              addRecipe={addRecipe}
              deleteRecipe={deleteRecipe}
            />
          }
        />

        <Route
          path="/recipes/:id"
          element={<RecipeDetail recipes={recipes} />}
        />

        <Route
          path="/recipes/edit/:id"
          element={
            <EditRecipe
              recipes={recipes}
              updateRecipe={updateRecipe}
            />
          }
        />
        
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;