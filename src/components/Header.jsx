import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Mysteriesdata from "../data/Mysteriesdata";
import "../css/Header.css";

const Header = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  // Search input change handler
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    // Find matching mysteries
    const matches = [];
    for (const category in Mysteriesdata) {
      Mysteriesdata[category].forEach((item, index) => {
        if (item.title.toLowerCase().includes(value.toLowerCase())) {
          matches.push({
            title: item.title,
            category,
            index,
          });
        }
      });
    }

    setSuggestions(matches);
  };

  // User clicks a suggestion
  const handleSelect = (category, index) => {
    navigate(`/mystery/${category}/${index}`);
    setQuery("");
    setSuggestions([]);
  };

  // On submit (pressing Exploring button)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelect(suggestions[0].category, suggestions[0].index);
    } else {
      alert("No mystery found!");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <img src="./logo.png" width="80px" alt="Logo" />
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link text-light active" href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/Mysteries">Mysteries</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/Gallery">Gallery</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/About">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/Contact">Contact</a>
            </li>
          </ul>

          {/* ----------- SEARCH FORM ----------- */}
          <div className="search-wrapper" style={{ position: "relative" }}>
            <form className="d-flex" role="search" onSubmit={handleSubmit}>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                value={query}
                onChange={handleChange}
              />
              <button className="btn btn-outline-success text-light" type="submit">
                Exploring
              </button>
            </form>

            {/* Suggestions dropdown */}
            {suggestions.length > 0 && (
              <ul
                className="search-suggestions"
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  width: "100%",
                  background: "#0a0015",
                  border: "1px solid #00ffcc",
                  borderRadius: "8px",
                  zIndex: 9999,
                  maxHeight: "300px",
                  overflowY: "auto",
                  padding: "0",
                  margin: "5px 0 0 0",
                  listStyle: "none",
                }}
              >
                {suggestions.map((item, i) => (
                  <li
                    key={i}
                    onClick={() => handleSelect(item.category, item.index)}
                    style={{
                      padding: "10px 15px",
                      cursor: "pointer",
                      color: "#fff",
                      borderBottom: "1px solid #00ffcc",
                    }}
                  >
                    {item.title}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
