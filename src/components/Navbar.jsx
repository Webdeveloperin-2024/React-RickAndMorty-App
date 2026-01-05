import { HeartIcon , TrashIcon } from '@heroicons/react/24/outline'
import { useState } from 'react';
import Modal from './Modal';
import {Character} from './CharacterList';


function Navbar({children}) {
  return (
    <nav  className="navbar">
          <div className="navbar__logo">LOGO 🤣</div>
          
        {children}
          
    </nav>
  )
}

export default Navbar;

export function SearchResult({numOfResult}) {
  return (
    <div className="navbar__result">Found {numOfResult} Characters</div>
  )
}
export function Search({query ,setQuery}) {
  return (
    
    <input   value={query}   onChange={(e)=>setQuery(e.target.value)} type="text" className="text-field" placeholder="search..." />
  
  )
}

export function Favourites({ favourites ,onDeleteFavourite }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Modal onOpen={setIsOpen} open={isOpen} title="List of Favourites">
        {favourites.map((item) => (<Character key={item.id} item={item} >

          <button className="icon  red"  onClick={() => onDeleteFavourite(item.id)}>
            <TrashIcon />
          </button>
        </Character>
        ))}
      </Modal>
    <button className="heart" onClick={() => setIsOpen((is) => !is)} >
              <HeartIcon className="heart  icon" />
      <span className=" heart  badge">{favourites.length }</span>
          </button>
          </>
  );
}