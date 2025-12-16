import { useParams } from "react-router-dom"
import { useContext, useEffect } from "react";
import { storeContext } from "../context/storeContext";
import Spinner from "../layout/Spinner";

function Recipe() {
    const { recipe, fetchOneRecipe, isLoading } = useContext(storeContext);
    const { id } = useParams();

    const isEmpty = Object.keys(recipe).length === 0


    // use effect is used to load side effects: which is when u want something to run something immediately the component loads. 
    useEffect(() => {
      fetchOneRecipe(id)  
    },[])

if (isLoading || isEmpty) {
    return <Spinner />;
}

  return (
    <div className="bg-white p-4 md:p-8 rounded-lg shadow-lg max-w-2xl mx-auto mt-8">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-4">
        {recipe.title}
      </h2>
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-48 md:h-64 object-cover rounded-md my-4"
      />
      <div className="flex flex-col md:flex-row justify-between items-center mb-4">
        <div className="text-center md:text-left">
          <p className="text-lg font-semibold">Ready in:</p>
          <p className="text-lg">{recipe.readyInMinutes} minutes</p>
        </div>
      </div>
      <div className="my-4">
        <p className="text-lg font-semibold mb-2">Ingredients:</p>
        <ul className="list-disc list-inside space-y-1">
          {recipe.extendedIngredients.map((ingredient) => (
           <li key={ingredient.id}>{ingredient.original}</li>
          ))}
        </ul>
      </div>
      <div className="my-4">
        <h3 className="text-xl md:text-2xl font-bold mb-2">How to Prepare:</h3>
        <ol className="list-decimal list-inside space-y-1">
          {recipe.analyzedInstructions[0].steps.map((step) => (
            <li key={step.number}>{step.step}</li>
          ))} 
        </ol>
      </div>
    </div>
  );
}
export default Recipe