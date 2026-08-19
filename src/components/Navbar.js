import React, { Component } from 'react'
import { Link, NavLink } from "react-router-dom";
export class Navbar extends Component {

  handleSearch = (e) => {
    e.preventDefault();
    const query = e.currentTarget.querySelector('input[name="search"]').value;
    if (query.trim() !== "") {
      window.location.href = `/search/${query}`;
    }
  };
  render() {
    return (
      <div>
        <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">NewsSphere</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <NavLink className="nav-link " exact activeStyle={{ color: "white", fontWeight: "bold", }} to="/">Home</NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" activeStyle={{ color: "white", fontWeight: "bold", }} to="/business">Business</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" activeStyle={{ color: "white", fontWeight: "bold", }} to="/entertainment">Entertainment</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" activeStyle={{ color: "white", fontWeight: "bold", }} to="/general">General</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" activeStyle={{ color: "white", fontWeight: "bold", }} to="/health">Health</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" activeStyle={{ color: "white", fontWeight: "bold", }} to="/science">Science</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" activeStyle={{ color: "white", fontWeight: "bold", }} to="/sports">Sports</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" activeStyle={{ color: "white", fontWeight: "bold", }} to="/technology">Technology</NavLink>
                </li>
              </ul>
              <form className="d-flex" onSubmit={this.handleSearch}>
                <input className="form-control me-2" type="search" name="search" placeholder="Search" aria-label="Search" />
                <button className="btn btn-outline-success" type="submit">Search</button>
              </form>
            </div>
          </div>
        </nav>
      </div>
    )
  }
}

export default Navbar
