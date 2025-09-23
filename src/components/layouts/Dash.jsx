//import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PropTypes from "prop-types";
import { useState } from "react";
import { NavLink } from "react-router-dom";

import "../../assets/css/dash.css";
import serdecoIcon from "../../assets/img/logoserdeco.png";
import expandImg from "./../../assets/img/circle-chevron-left-solid.png";
import collapseImg from "./../../assets/img/circle-chevron-right-solid.png";
import {
  faHandHoldingDollar,
  faHouse,
  faIdCardClip,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
function Dash({ children }) {
  return (
    <>
      <Navbar />
      <Sidebar>{children}</Sidebar>
    </>
  );
}

Dash.propTypes = {
  children: PropTypes.node.isRequired,
};

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-white m-2">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img
              src={serdecoIcon}
              alt="Logo"
              height="90"
              width="auto"
              className="d-inline-block align-text-top "
            />
          </a>
          <div className="d-flex flex-grow-1 justify-content-between align-items-center">
            <form className="d-flex flex-grow-1 mx-4" role="search"></form>
            <div className="dropdown ">
              <button
                className="btn btn-outline-body dropdown-toggle"
                type="button"
                id="dropdownMenuButton"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                admin
              </button>
              <ul
                className="dropdown-menu dropdown-menu-end"
                aria-labelledby="dropdownMenuButton"
              >
                <li>
                  <a className="dropdown-item">Perfil</a>
                </li>
                <li>
                  <a className="dropdown-item">Cerrar sesión</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

Navbar.propTypes = {
  user: PropTypes.object,
};

function Sidebar({ children }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };
  return (
    <div className="container-fluid ">
      <div className="row flex-nowrap ">
        <div
          className={`bg-success col-auto col-md-${
            isCollapsed ? "1" : "3"
          } col-lg-${isCollapsed ? "1" : "3"} min-vh-100 borde-content`}
        >
          <div className="bg-success p-2 borde-content">
            <div className="d-flex justify-content-between align-items-center">
              <button
                onClick={toggleSidebar}
                className="btn btn-light btn-sm mt-5"
              >
                <img
                  src={isCollapsed ? collapseImg : expandImg}
                  alt={isCollapsed ? "Expand" : "Collapse"}
                  width="20"
                  height="20"
                />
              </button>
            </div>
            <ul className="nav nav-pills flex-column mt-5 ">
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `nav-link  text-decoration-none ${
                      isActive
                        ? "active  bg-warning text-success"
                        : "text-white"
                    }`
                  }
                >
                  <FontAwesomeIcon icon={faHouse} className="fs-5" />
                  {!isCollapsed && (
                    <span className="fs-5 d-none ms-3 d-sm-inline">Home</span>
                  )}
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/Comercial"
                  className={({ isActive }) =>
                    `nav-link  text-decoration-none ${
                      isActive
                        ? "active  bg-warning text-success"
                        : "text-white"
                    }`
                  }
                >
                  <FontAwesomeIcon icon={faIdCardClip} className="fs-5" />
                  {!isCollapsed && (
                    <span className="fs-5 d-none ms-3 d-sm-inline">
                      Comercial
                    </span>
                  )}
                </NavLink>
              </li>

              <li className="nav-item">
                {/*} <NavLink
                  to="/Recaudacion"
                  className={({ isActive }) =>
                    `nav-link  text-decoration-none ${
                      isActive
                        ? "active  bg-warning text-success"
                        : "text-white"
                    }`
                  }
                >
                  <FontAwesomeIcon
                    icon={faHandHoldingDollar}
                    className="fs-5"
                  />

                  {!isCollapsed && (
                    <span className="fs-5 d-none ms-3 d-sm-inline">
                      Recaudacion
                    </span>
                  )}
                </NavLink>*/}
              </li>
            </ul>
          </div>
        </div>
        <div
          className={`col p-3 ${
            isCollapsed ? "col-md-11 col-lg-11" : "col-md-9 col-lg-9"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

Sidebar.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Dash;
