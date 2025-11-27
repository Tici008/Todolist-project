import React, { useState } from "react";
import "./button.css";

function ButtonHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const MenuOption = ({ label }) => (
    <button className="menu-option" onClick={toggleMenu}>
      <i class="fa-solid fa-table-columns"></i>
      <span className="option-label">{label}</span>
    </button>
  );

  return (
    <div className="newitem-container">
      <button className="btn-header" onClick={toggleMenu}>
        New Item
      </button>
      {isMenuOpen && (
        <div className="dropdown-menu">
          <MenuOption label={"New Column"} />
        </div>
      )}
    </div>
  );
}

export default ButtonHeader;
