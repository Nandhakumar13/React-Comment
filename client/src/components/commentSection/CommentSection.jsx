import React from 'react';
import './commentSection.css';

import { comments } from '../../data/comment.js';
import CommentList from '../commentList/CommentList.jsx';
import { buildCommentTree } from "../../utils/commentUtils";


const CommentSection = () => {
    const nestedComments = buildCommentTree(comments);
    console.log(comments);
  return (
    <div>
        <CommentList comments={nestedComments} />
    </div>
  )
}

export default CommentSection