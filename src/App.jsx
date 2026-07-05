import recipes from "./recipes.json";
import Recipe from "./components/Recipe/Recipe";


function App() {

  return (
    <>
    <Recipe recipe={recipes}/>
    </>
  
    
  )
}

export default App
