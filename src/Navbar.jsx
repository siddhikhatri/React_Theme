// import { Link } from "react-router-dom"
import { Link } from "react-router-dom";


export default function Navbar()
{
    return (
        <>
        <div id="menu-wrapper">
    <div id="menu">
      <ul>
        
        <li className="current_page_item">
          <Link to="/home">Home</Link>
        </li>
        
        <li>
          <Link to="/about">About</Link>
        </li>
        
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </div>
    {/* end #menu */}
  </div>
  <div id="header-wrapper">
    <div id="header">
      <div id="logo">
        <h1>
          <a href="#">Healthy Life</a>
        </h1>
        <p>
          Design by{" "}
          <a href="http://templated.co" rel="nofollow">
            TEMPLATED
          </a>
        </p>
      </div>
    </div>
  </div>
        </>
    )
}
