import { useState, useEffect } from "react";
import{ toast,  Toaster } from "react-hot-toast";
import axios from "axios";
import "./App.css";
import Navbar , {SearchResult , Search , Favourites} from "./components/Navbar";
import CharacterList from "./components/CharacterList";
import CharacterDetail from "./components/CharacterDetail";


export default function App() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [favourites, setFavourites] = useState(() => JSON.parse(localStorage.getItem("FAVOURITES")) || []);
  const [selectedId, setSelectedId] = useState(null);


useEffect(() => {
  localStorage.setItem("FAVOURITES", JSON.stringify(favourites));
}, [favourites]);

  const handleSelectCharacter = (id) => {
    setSelectedId(prevId => prevId === id ? null : id);
    
  }

  const handleAddFavourite = (char) => {
    setFavourites(prevFavourites => [...prevFavourites, char]);
  };

  const handleDeleteFavourite = (id) => {
    setFavourites(prevFavourites => prevFavourites.filter(favourite => favourite.id !== id));
  }
  const isAddToFavourite = favourites.map((favourite) => favourite.id).includes(selectedId);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const { data } = await axios.get(`https://rickandmortyapi.com/api/character?name=${query}`);	
      
      
      setCharacters(data.results.slice(0, 5));
      //setIsLoading(false);
      } catch (error) {
        setCharacters([]);
        toast.error(error.response.data.error);
        //setIsLoading(false);
        //console.log(error.message);
        //setError(error.message);

      }finally {
        setIsLoading(false);}
    }  

    if (query.length < 3) {
      setCharacters([]);
      return;
    }
    fetchData();
  }, [query]);

  return (
    <div className="App">
      <Toaster />
      
        
      <Navbar  >
        <Search query={query} setQuery={setQuery}/>
        <SearchResult numOfResult={characters.length} />
        <Favourites  favourites={favourites} onDeleteFavourite={handleDeleteFavourite} />
      </Navbar>
      <Main >
        <CharacterList   selectedId={selectedId} characters={characters}  isLoading={isLoading}  onSelectCharacter={handleSelectCharacter}/>
        <CharacterDetail  selectedId={selectedId}  onAddFavourite={handleAddFavourite}   isAddToFavourite={isAddToFavourite}  isLoading={isLoading}/>
      </Main>
    </div>
  );
}

function Main ({children}) {
  return (
    <div className="main">
      {children}
    </div>
  );
}