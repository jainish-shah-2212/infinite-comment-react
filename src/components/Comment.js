
import React, {useEffect, useState} from "react";
import Action from "./Action";

import "../index.css";

const Comment = ({ 
    comment,
    handleInsertComment,
    handleEditComment,
    handleDeleteComment
}) => {

    const [inputValue, setInputValue] = useState("");
    const [editMode, setEditMode] = useState(false);
    const [showInput, setShowInput] = useState(false);
    const [expanded, setExpanded] = useState(false);
    
    const inputRef = React.useRef(null);


    useEffect(() => { inputRef?.current?.focus(); }, [editMode]);

    const handleChange = (e) => {
        e.preventDefault();
        setInputValue(e.target.value);
    }


    const handleReply = (ev) => {
        ev.preventDefault();
        setExpanded(!expanded);
        setShowInput(!showInput);
    }

    const handleCancel = (ev) => {
        ev.preventDefault();
        setEditMode(false);
        if(inputRef.current) 
            inputRef.current.innerText = comment.value;

    }

    const handleDelete = (ev) => {}

    const handleEdit = (ev) => {
        setEditMode(!editMode);
    }

    const onAddComment = (ev) => {
        ev.preventDefault();
        if(editMode){
            handleEditComment(comment.id, inputRef?.current?.innerText);
            setEditMode(false); 
        }else{
            if(inputValue.trim() === "") {
                return;
            }
            setExpanded(true);
            handleInsertComment(comment.id, inputValue);
            setShowInput(false);
            setInputValue("");
        }
    }

    const handleSave = (ev) => {}

    return (<div> 
        {comment.id === 1 
            ? <div style={{display : "flex"}}> 
                <input 
                    type="text" 
                    autoFocus
                    onChange={handleChange} 
                    value={inputValue} 
                    placeholder="Add a comment"
                /> 
                <button onClick={onAddComment}> Comment </button>
            </div>
            :  <div className="comment">
                    <span 
                        ref={inputRef}
                        suppressContentEditableWarning={editMode}
                        contentEditable={editMode}> {comment.value} </span>
                    <div className="actions">
                        {editMode 
                            ? <> 
                                <Action type="save" className="edit" handleClick={onAddComment}/>
                                <Action type="cancel" className="cancel" handleClick={handleCancel}/>
                            </> 
                            : <> 
                                <Action type="reply" className="reply" handleClick={handleReply}/>
                                <Action type="edit" className="edit" handleClick={handleEdit}/>
                                <Action type="delete" className="delete" handleClick={handleDelete}/>
                             </>
                        }
                    </div>

                </div>

        }

        <div style={{ marginLeft: '20px'}}>
            {showInput && (
                <>
                    <input value={inputValue} onChange={ handleChange }/>
                    <Action type={"reply"} className="reply" handleClick={onAddComment} />
                    <Action type={"cancel"} className="cancel" handleClick={() => setShowInput(false)} />
                </>
            
            )
            }
            {   comment?.children?.map(child => (
                    <Comment  
                        key={child.id} 
                        comment={child} 
                        handleInsertComment={handleInsertComment}
                        handleDeleteComment={handleDeleteComment}
                        handleEditComment={handleEditComment}
              
                    />
                ))
            }

        </div>

        
        </div>);

}

export default Comment;