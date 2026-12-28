import React from "react";
import "./CommentItem.css";

import {formatDate} from "../../utils/commonUtils";

const CommentItem = ({ data }) => {
  return (
    <div className="comment-box">
      <div className="comment-part">
        <div>
          <h4>{data.user.name}</h4>
          <p>{formatDate(data.createdAt)}</p>
        </div>
        <div>
          <p>{data.text}</p>
        </div>
      </div>
      <div className="like-part">
        <p>{data.likesCount}</p>
      </div>
    </div>
  );
};

export default CommentItem;
