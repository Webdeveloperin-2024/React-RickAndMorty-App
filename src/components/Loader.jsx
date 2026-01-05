
import { LoaderIcon } from "react-hot-toast";
 export default function Loader() {
   return (
    <div style={{display:"flex",gap:"1rem",alignItems:"center" , color:"var(--slate-300)"}}>
    
    <p  className="loader">
      Loading Data ...
       </p>
       <LoaderIcon className="icon red" style={{width:"1.3rem" , height: "1.3rem"} } />
       </div>
  )
}

