import React from 'react';
import './commentSection.css';

import { comments } from '../../data/comment.js';
import CommentList from '../commentList/CommentList.jsx';
import { buildCommentTree } from "../../utils/commonUtils.js";


const CommentSection = () => {
    const nestedComments = buildCommentTree(comments);
    console.log("nested comments",nestedComments);
  return (
    <div>
        <CommentList comments={nestedComments} />
    </div>
  )
}

export default CommentSection