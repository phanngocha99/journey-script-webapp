import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import "./Navbar.css";
import { navbarHomePageData } from "../data/landing-page";

export default function Navbar() {
  const navbarData = navbarHomePageData;
  const [activeDropdownKey, setActiveDropdownKey] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdownKey(null);
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveDropdownKey(null);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleToggleDropdown = (e, key, hasChild) => {
    e.preventDefault(); // Prevent the browser reloading page due to the <a> tag
    if (hasChild) {
      setActiveDropdownKey((prevKey) => (prevKey === key ? null : key));
    } else {
      setActiveDropdownKey(null);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar" ref={navRef}>
      <button
        type="button"
        className={`mobile-nav-toggle ${isMenuOpen ? "is-open" : ""}`}
        aria-label={
          isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <span className="hamburger-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <ul
        id="primary-navigation"
        className={`nav-links ${isMenuOpen ? "is-open" : ""}`}
      >
        {Object.entries(navbarData).map(([key, value]) => {
          const hasChild = value.dropChild && value.dropChild.length > 0;
          const isOpen = activeDropdownKey === key;
          return (
            <li className="nav-item-container" key={key}>
              <a
                href=""
                className="nav-item"
                aria-haspopup={hasChild ? "true" : undefined}
                aria-expanded={hasChild ? isOpen : undefined}
                onClick={(e) => handleToggleDropdown(e, key, hasChild)}
              >
                <span>{value.name}</span>
                {hasChild && (
                  <ChevronDown
                    className={`icon-chevron ${isOpen ? "open" : ""}`}
                  />
                )}
                <span className="divider"> </span>
              </a>
              {/* Render menu dropdown when isOpen = true */}
              {hasChild && (
                <ul className={`dropdown-menu ${isOpen ? "show" : ""}`}>
                  {value.dropChild.map((subItem, index) => (
                    <li key={index} className="dropdown-item">
                      <a
                        href=""
                        onClick={(event) => {
                          event.preventDefault();
                          setActiveDropdownKey(null);
                          setIsMenuOpen(false);
                        }}
                      >
                        {subItem}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
