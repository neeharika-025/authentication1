import {BrowserRouter,Route,Routes} from "react-router-dom"
import Home from "./components/routing/home"
import About from "./components/routing/about";
import Contact from "./components/routing/contact";
// import Routing from "./components/routing/blogComponent"
import EachItem from "./components/routing/eachItem";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/items/:id" element={<EachItem/>}/>

        </Routes>
      </BrowserRouter>
    </div>
  );
};  

export default App;
