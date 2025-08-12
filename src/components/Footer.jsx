// components/Footer.jsx
import React from "react";
import Logo from "../img/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <img className="footer__logo" src={Logo} alt="BKBO logo" />
        <span>
          Made with ♥ and <b>React.js</b>.
        </span>
      </div>

      
    </footer>
  );
};

export default Footer;
