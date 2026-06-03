import React, { useState, useEffect } from "react";

function Alert(props) {
  return (
    <>
    <div className={`alert alert-${props.type}`}>
      {props.message}
    </div>

    </>
  );
}

export default Alert;