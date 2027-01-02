import React from 'react';
import './commentList.css';
import CommentItem from '../commentItem/CommentItem';

const CommentList = ({comments}) => {
  return (
    <div>
        {
            comments.length > 0 && comments.map((data,index) => (
                <CommentItem data={data}  key={data.id}/>
            ))
        }
        
    </div>
  )
}

export default CommentList