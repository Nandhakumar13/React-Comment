import React from "react";
import "./commentItem.css";

import { formatDate } from "../../utils/commonUtils";
import CommentList from "../commentList/CommentList";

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
          <div className="like-part">
            <p>{data.likesCount} likes</p>
          </div>
        </div>
      </div>
      {/* replies part   */}
      {data?.replies.length > 0  && (
        <div className="comment-reply">
            <CommentList comments={data.replies} />
        </div>
      )}
    </div>
  );
};

export default CommentItem;
