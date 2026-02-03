import { useState } from "react";
import { v4 as id } from "uuid";
import "./index.css";
import CommentItem from "../commentItem";

const Comments = () => {
  const [title, setTtitle] = useState("");
  const [decsc, setDesc] = useState("");
  const [comment, setComment] = useState([]);
  const [search,setSearch]=useState("")

  const onChangeSearchComment=(event)=>{
    setSearch(event.target.value)
  }

  const filterComment=comment.filter((each)=>
    each.name.toLowerCase().includes(search.toLowerCase())
  )


  const deleteComment=id=>{
   const filterCommentss= comment.filter((each)=>each.uniqNo!==id
)
setComment(filterCommentss)
}
  const onChangeTitle = (event) => {
    setTtitle(event.target.value);
  };

  const onChangeDesc = (event) => {
    setDesc(event.target.value);
  };

  const onSubmitFoem = (e) => {
    e.preventDefault();
    const newComment = {
      name: title,
      decsc,
      date: new Date(),
      uniqNo: id(),
    };
    setTtitle("");
    setDesc("");
    setComment((prevStat) => [...prevStat, newComment]);
  };

  console.log(comment);
  return (
    <div>
        <input className="search-btn" type="search" onChange={onChangeSearchComment} value={search}></input>
      <form className="forms" onSubmit={onSubmitFoem}>
        <input
        className="title"
          type="text"
          placeholder="enter title"
          onChange={onChangeTitle}
          value={title}
        />
        <textarea
        className="description"
          placeholder="enter description"
          onChange={onChangeDesc}
          value={decsc}
        />
        <button type="submit">Add comment..</button>
      </form>
      <hr />

      

<ul>{
    filterComment.map((each)=>
    <CommentItem commentDetails={each} deleteComment={deleteComment} key={each.uniqNo}/>) 
}
</ul>

      
    </div>
  );
};

export default Comments;