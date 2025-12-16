import React from 'react'
import { useContext } from 'react'
import { storeContext } from '../context/storeContext.jsx'
import { Link } from 'react-router-dom'
import Spinner from '../layout/Spinner.jsx'

function Dashboard() {
  
  const { ingredients, setIngredients, recipes, fetchRecipes, isLoading, clearRecipes } = useContext(storeContext)

  if (isLoading) {
    return (
      <Spinner/>
    );
  }

  return (
    <div className={
      recipes.length === 0
        ? `hero-height flex flex-col items-center justify-center`
        : `flex flex-col items-center justify-center`
      }
    >

      <h1 className="text-2xl font-bold text-black">
        Welcome to Recipe App: Let's find you a delicious recipe
      </h1>
      <form className="bg-white flex items-center justify-center w-full md:w-1/2 lg:w-1/3 xl:w-1/4 py-4 px-6 rounded-md" onSubmit={(e) => {
        e.preventDefault()
        fetchRecipes()
      }
      }>
        <input
          type="text"
          placeholder="Enter your Ingredients"
          value={ ingredients }
          onChange={(e) => {setIngredients(e.target.value)}}
          className="w-52 px-4 py-2 rounded-md text-black border-2 border-black"
        />
        <button
          type="submit"
          className="bg-black text-white mx-3 px-4 py-2 rounded-md hover:bg-gray-700"
        >
          Search
        </button>
        <button
          type="button"
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-gray-700"
          onClick={(e) => {
            clearRecipes();
          }}
        >
          Clear
        </button>
      </form>

      <section className="mt-8 md:flex md:flex-row md:space-x-4 lg:space-x-8 xl:space-x-12">
        {recipes.map((recipe) => {
            return (
              <div className="md:w-1/2 lg:w-1/3 xl:w-1/4 bg-white rounded-md p-4 shadow-md" key={recipe.id}>
                <h2 className="text-lg font-bold">{recipe.title}</h2>
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-auto rounded-md"
                />
                <Link
                  to={`/recipe/${recipe.id}`}
                  className="block w-full text-center text-white bg-black rounded-md py-2 px-4 hover:bg-gray-700"
                >
                  View Recipe
                </Link>
              </div>
            );
        })}
      </section>
    </div>
  )
}

export default Dashboard