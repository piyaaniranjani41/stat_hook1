//import logo from './logo.svg';
import './App.css';
import TextForm from './textform';
import Navbar from './Navbar';
import { useState } from 'react';
import PropTypes from 'prop-types';
import React from "react";
import Toggle from './Toggle';
import Alert from './Alert';

function App() {
  const [text,setText]=useState("Dark");
 
  return (
    <>
    <Navbar title={text}/><Toggle/>
      <TextForm />
      <Alert title={alert} />
      

    </>
  );
}

export default App;                           
