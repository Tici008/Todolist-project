import React from "react";
import ButtonHeader from "./button";
import "./header.css";
import Searchicon from "../ICON/Searchicon";

function Header() {
  return (
    <div className="header-container">
      <div className="header-search-wrapper">
        <Searchicon />
        <input
          className="header-search"
          type="search"
          placeholder="Search Items"
        />
      </div>
      <ButtonHeader />
    </div>
  );
}

export default Header;
