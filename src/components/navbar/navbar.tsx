import "./navbar.css";
import logo from "./../../assets/images/logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faTools, faImages, faEnvelope } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navBarLogoDiv">
        <img className="logoImage" src={logo} alt="" />
      </div>
      <div />
      <ul>
        <li>
          <button className="navBtn">
            <FontAwesomeIcon className='icons' icon={faHouse} />
            Home
          </button>
        </li>

        <li>
          <button className="navBtn">
            <FontAwesomeIcon className='icons' icon={faTools} />
            Serviços
          </button>
        </li>

        <li>
          <button className="navBtn">
            <FontAwesomeIcon className='icons' icon={faImages} />
            Galeria
          </button>
        </li>

        <li>
          <button className="navBtnCircle">
            <FontAwesomeIcon className='iconCircle' icon={faEnvelope} />
            Contato
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
