import React, { useRef, useState } from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisVertical, faXmark } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const menuRef = useRef();

  // ✅ Use class toggling instead of inline styles
  const openMenu = () => {
    menuRef.current.classList.add("open");
  };

  const closeMenu = () => {
    menuRef.current.classList.remove("open");
  };

  // Optional: close menu on link click (better UX on mobile)
  const handleMenuClick = (menuName) => {
    setMenu(menuName);
    closeMenu();
  };

  return (
    <>
      <div className="navbar">
        <img src={logo} alt="logo" className="logo" />
        <FontAwesomeIcon
          icon={faEllipsisVertical}
          className="menu-dots"
          onClick={openMenu}
        />

        <ul ref={menuRef} className="nav-items">
          <FontAwesomeIcon
            icon={faXmark}
            className="close-icon"
            onClick={closeMenu}
          />

          <li>
            <AnchorLink className="anchor-link" offset={50} href="#home">
              <p
                onClick={() => handleMenuClick("home")}
                className={menu === "home" ? "active" : ""}
              >
                Home
              </p>
            </AnchorLink>
          </li>

          <li>
            <AnchorLink className="anchor-link" offset={50} href="#about">
              <p
                onClick={() => handleMenuClick("about")}
                className={menu === "about" ? "active" : ""}
              >
                About us
              </p>
            </AnchorLink>
          </li>

          <li>
            <AnchorLink className="anchor-link" offset={50} href="#project">
              <p
                onClick={() => handleMenuClick("project")}
                className={menu === "project" ? "active" : ""}
              >
                Projects
              </p>
            </AnchorLink>
          </li>

          <li>
            <AnchorLink className="anchor-link" offset={50} href="#contact">
              <p
                onClick={() => handleMenuClick("contact")}
                className={menu === "contact" ? "active" : ""}
              >
                Contact
              </p>
            </AnchorLink>
          </li>
        </ul>

        <div className="nav-connect">
          <AnchorLink className="anchor-link" offset={50} href="#contact">
            Connect With Me
          </AnchorLink>
        </div>
      </div>
    </>
  );
};

export default Navbar;
