import React from 'react';
import PropTypes from 'prop-types';

export default function Toggle(props)
{
    return(
    <>
    
  <div className={`form-check form-switch text-${
    props.mode === "light" ? "dark" : "light"
    }`}>


        <input className="form-check-input" 
        type="checkbox" 
        role="switch" 
        id="flexSwitchCheckDefault" 
        onClick={props.toggleMode} />

        <label 
        className="form-check-label" 
        htmlfor="flexSwitchCheckDefault">
          Enable Dark Mode
        </label>

  </div>

</>

);


}