import React from "react";
import "./Nav.css";
import { Link } from "react-scroll";

const Nav = () => {
  return (
    <nav className="nav">
      <h1>PORTFOLIO</h1>
      <ul>
        <li>
          <Link to="home"  activeClass ='active' spy={true} smooth={true} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="about"  activeClass ='active' spy={true} smooth={true} duration={500}  offset={-80}>
            About
          </Link>
        </li>
        <li>
          <Link to="project" activeClass ='active' spy={true}  smooth={true} duration={500}>
            Project
          </Link>
        </li>
        <li>
          <Link to="contact" activeClass ='active' spy={true} smooth={true} duration={500}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;

