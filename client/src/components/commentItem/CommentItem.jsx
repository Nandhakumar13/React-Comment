import React from 'react';
import './CommentItem.css'

const CommentItem = ({data}) => {
  return (
    <div>
       {data.text}
    </div>
  )
}

export default CommentItem