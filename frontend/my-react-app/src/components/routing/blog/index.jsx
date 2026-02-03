import "./index.css"
import { Link } from "react-router-dom"
const Blog=(props)=>{
    const {blogDetails}=props
    const {title,image_url,avatar_url,author,id}=blogDetails
    return(
        <div>
            <Link to={`/items/${id}`}>
            <h1>{title}</h1>
            <img className="image" src={image_url}/>
            <img className="authorImage" src={avatar_url}/>
            <h5>{author}</h5>
            </Link>
        </div>
    )
}
export default Blog