import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import App from './App'
//import { hydrate, render } from "react-dom";
//
//const rootElement = document.getElementById("root");
//if (rootElement.hasChildNodes()) {
//  hydrate(<App />, rootElement);
//} else {
//  render(<App />, rootElement);
//}

//Code for running non-statically

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
