import React from 'react';
import './commentSection.css';

import { comments } from '../../data/comment.js';
import CommentList from '../commentList/CommentList.jsx';

const CommentSection = () => {

    console.log(comments);
  return (
    <div>
        <CommentList comments={comments} />
    </div>
  )
}

export default CommentSection