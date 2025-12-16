import { createContext, useState } from "react";

export const storeContext = createContext();

export const StoreProvider = ({ children }) => {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [recipe, setRecipe] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const apiKey = import.meta.env.VITE_SPOONACULAR_API_KEY;
  const apiUrl = import.meta.env.VITE_SPOONACULAR_API_URL;

  function clearRecipes() {
    setRecipes([]);
    setIngredients("");
  }

  // function fetchRecipes() {
  //function to fetch recipes based on ingredients

  async function fetchRecipes() {
    try {
      setIsLoading(true);
      const response = await fetch(
        `${apiUrl}/recipes/findByIngredients?apiKey=${apiKey}&ingredients=${ingredients.trim()}&number=2`
      );

      if (response.status === 200) {
        const data = await response.json();
        console.log(data);
        setIsLoading(false);
        setRecipes(data);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  }

  async function fetchOneRecipe(id) {
    try {
      setIsLoading(true);
      const response = await fetch(
        `${apiUrl}/recipes/${id}/information?apiKey=${apiKey}`
      );

      if (response.status === 200) {
        const data = await response.json();
        setIsLoading(false);
        console.log(data);
        setRecipe(data);
      }
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  }

  //exporting states/functions/data
  const contextObj = {
    ingredients,
    setIngredients,
    recipes,
    setRecipes,
    fetchRecipes,
    isLoading,
    setIsLoading,
    clearRecipes,
    recipe,
    fetchOneRecipe,
  };
  return (
    <storeContext.Provider value={contextObj}>{children}</storeContext.Provider>
  );
};
