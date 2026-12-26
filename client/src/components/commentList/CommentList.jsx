import React from 'react';
import './commentList.css';
import CommentItem from '../commentItem/CommentItem';

const CommentList = ({comments}) => {
  return (
    <div>
        {
            comments.length && comments.map((data,index) => (
                <CommentItem data={data}  key={index}/>
            ))
        }
        
    </div>
  )
}

export default CommentList