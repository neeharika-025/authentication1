import {Link} from "react-router-dom"
import Routing from "../blogComponent"
const Home=()=>{
    return(
        <div>
           
            <h1>Home</h1>
            <Link to="/contact">
            <h1>Contact</h1>
            </Link>
            <Link to="/about">
            <h1>About</h1>
            </Link>
            <Routing/>
        </div>

    )
}
export default Home