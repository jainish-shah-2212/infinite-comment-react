import { useEffect } from "react";

const useComment = () => {

    const addComment = (comment, commentId, value) => {
        if(comment.id == commentId) {
            return {
                ...comment,
                children: [...comment.children, { id: Date.now(), value, children: [] }]
            };
        }
        const updatedChildren = comment.children.map(child => 
            addComment(child, commentId, value)
        );
        return {
            ...comment,
            children: updatedChildren
        };
    };
    const editComment = (comment,commentId,value) => {
        if(comment.id === commentId) {
            return {
                ...comment,
                value
            };
        }
        const updatedChildren = comment.children.map(child => 
            editComment(child, commentId, value)
        );
        return {
            ...comment,
            children: updatedChildren
        };
    };
    const deleteComment = (comment,commentId) => {
        if(comment.id === commentId) {
            return null; // Remove the comment
        }
        const updatedChildren = comment.children
            .map(child => deleteComment(child, commentId))
            .filter(child => child !== null); // Filter out nulls (deleted comments)
        return {
            ...comment,
            children: updatedChildren
        };
    };

    return {
        addComment,
        editComment,
        deleteComment
    }

}

export default useComment;