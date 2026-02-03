import { useState } from "react";

const CommentItem=props=>{
    const {commentDetails,deleteComment}=props;
    const {name,decsc, date, uniqNo}=commentDetails;

    const [isLiked, setIsLiked]=useState(false)

    const onDelete=()=>{
        deleteComment(uniqNo)
    }

    const onToggleLike = ()=>{
        setIsLiked(prev=>!prev)
    }

    const likeImage=isLiked
    ? "https://www.freeiconspng.com/thumbs/youtube-like-png/youtube-like-button-png-11.png"
    : "https://cdn-icons-png.freepik.com/512/6611/6611465.png"

    return(
        <div>
            <h3>{name}</h3>
            <p>{decsc}</p>
            <p>{date.toLocaleTimeString()}</p>
            <button onCLick={onDelete}>Delete</button>

            <img
                src={likeImage}
                onClick={onToggleLike}
                alt="like"
                className="like-image"
            />
        </div>
    )
}

export default CommentItem