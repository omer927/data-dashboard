import { useState } from 'react'
import RecipeInfo from './Components/RecipeInfo'
import './App.css'

function App() {
  const [list, setList] = useState(null)
  const [filteredResult, setFilteredResults] = useState([])
  const [searchInput, setSearchInput] = useState("")

  useEffect(() => {
    const fetchAllRecipeDat = async () => {
      const response = await fetch (
        "",
        {
          header : {
            "": API_KEY,
          },
        }
      )
      const data = await response.json()
      setList(data)
    }
    fetchAllRecipeData().catch(console.error)
  }, [])

  const searchItems = searchValue => {
    setSearchInput(searchValue)
    if(searchValue !== ""){
      const filteredData = list.filter(recipe =>
        recipe.name.toLowerCase().includes(searchValue.toLowerCase()) || 
        // there was supposed to be something here
      )
      setFilteredResults(filteredData)
    } else {
      setFilteredResults(list)
    }
  }

  return (
    <div className ="whole-page">
      <h1>Title</h1>
      <input 
        type="text"
        placeholder="Search..."
        onChange={(inputString) => searchItems(inputString.target.value)}
      />
      <ul>
        {searchInput.length > 0
          ? setFilteredResults.map(recipe =>(
            <RecipeInfo 
            key={recipe.id}
            id={recipe.id}
            image={recipe.image}
            name={recipe.name}
            price={recipe.current_price}
          />
          ))
          : list?.map(recipe =>(
          {/*  <li key={recipe.id}>{recipe.name}</li> */}
          <RecipeInfo 
            key={recipe.id}
            id={recipe.id}
            image={recipe.image}
            name={recipe.name}
            price={recipe.current_price}
          />
        ))}
      </ul>
    </div>
  )
}

export default App
