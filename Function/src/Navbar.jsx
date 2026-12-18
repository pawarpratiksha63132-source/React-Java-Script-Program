import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div style={{backgroundColor:"black",padding:"15px",display: "flex",gap:"20px"}}>
      
      <Link to="/" style={{ color:"white",textDecoration: "none", fontsize: "20px" }}>Home</Link> {" "}

      <Link to="/about" style={{color:"white", textDecoration:"none", fontSize:"20px" }}>About</Link> {" "}

      <Link to="/contact"style={{color:"white", textDecoration:"none", fontSize:"20px" }} >Contact</Link>
    </div>
  );
}

export default Navbar;