import React, {useState} from "react";

const Action = ({ handleClick , type, className }) => {

    return <button onClick={handleClick} className={className}> {type} </button>

}

export default Action;