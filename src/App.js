import logo from './logo.svg';
import './App.css';

import Comment from './components/Comment';

import React, { useState } from 'react';
import useComment from './hooks/useComment';

const initialState = {
  id : 1,
  children : []
};


function App() {
  const [comment, setComment] = useState(initialState);

  const { addComment, deleteComment, editComment } = useComment();

  const handleInsertComment = (commentId,value) => {
    const updatedTree  = addComment(comment, commentId, value);
    setComment(updatedTree);
  }

  const handleEditComment = (id, updatedComment) => {
    const updatedTree = editComment(comment, id, updatedComment);
    setComment(updatedTree);
  }

  const handleDeleteComment = (id) => {
    const updatedTree = deleteComment(comment, id);
    setComment(updatedTree);
  }

  console.log("Comment Tree:", comment);

  return (
    <div className="App">
        <Comment 
          handleInsertComment={handleInsertComment}
          handleDeleteComment={handleDeleteComment}
          handleEditComment={handleEditComment}
          comment={comment} />
    </div>
  );
}

export default App;
