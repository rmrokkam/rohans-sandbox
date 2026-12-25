import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./NavbarComponent.css";
import LogoColor from "../assets/rohan_logo_color.png";
import LogoWhite from "../assets/rohan_logo_white.png";

const NavbarComponent = () => {
  // Function to handle navigation
  const navigator = useNavigate();
  const handleNavigation = (path) => {
    navigator(path);
  };

  // State to manage the logo image
  const [logo, setLogo] = useState(LogoColor);
  // Reference to the navigation element
  const navRef = useRef(null);

  // useEffect hook to add scroll event listener
  useEffect(() => {
    // Function to handle scroll event
    const handleScroll = () => {
      // Check if pageYOffset is greater than 50
      if (window.pageYOffset > 50) {
        // Add and remove classes based on scroll position
        navRef.current.classList.add("navbar-reduce");
        navRef.current.classList.remove("navbar-trans");
        // Change logo to LogoWhite
        setLogo(LogoWhite);
      } else {
        // Add and remove classes based on scroll position
        navRef.current.classList.add("navbar-trans");
        navRef.current.classList.remove("navbar-reduce");
        // Change logo to LogoColor
        setLogo(LogoColor);
      }
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Return JSX for the navigation component
  return (
    <nav
      ref={navRef}
      className="navbar navbar-b navbar-trans navbar-expand-md fixed-top"
      id="mainNav"
    >
      <div className="container">

        {/* Logo with link to home */}
        <div className="navbar-brand" onClick={() => handleNavigation("../projects")}>
          <img className="navbar_logo" src={logo} alt="logo" style={{ maxWidth: "100px" }} />
        </div>
        {/* Title with link to home */}
        <a href="#home" className="navbar-title">
          <h1 className="text-white">Rohan's Sandbox</h1>
        </a>

        {/* Button for toggling the navigation menu on smaller screens */}
        {/* <button
          className="navbar-toggler collapsed"
          type="button"
          data-toggle="collapse"
          data-target="#navbarDefault"
          aria-controls="navbarDefault"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button> */}

        {/* Navigation links */}
        <div className="navbar-collapse collapse justify-content-end" id="navbarDefault">
          <ul className="navbar-nav">
            <li className="nav-item">
              <p className="nav-link active" onClick={() => handleNavigation("/")}>
                Home
              </p>
            </li>
            <li className="nav-item">
              <p className="nav-link" onClick={() => handleNavigation("/projects")}>
                Projects
              </p>
            </li>
            <li className="nav-item">
              <a className="nav-link" onClick={() => handleNavigation("/resume")}>
                Resume
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" onClick={() => handleNavigation("/contact")}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavbarComponent;
