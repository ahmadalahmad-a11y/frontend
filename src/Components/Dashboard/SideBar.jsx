import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { NavLink, useNavigate } from "react-router-dom";
import { Menu } from "../../Context/MenuContext";
import { useContext, useEffect, useState } from "react";
import { USER } from "../../Api/Api";
import { Axios } from "../../Api/axios";
import { links } from "./NavLink";
export default function SideBar() {
  const menu = useContext(Menu);
  const isOpen = menu.isOpen;
  const setIsOpen = menu.setIsOpen;

  // User
  const [user, setUser] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    Axios.get(`/${USER}`)
      .then((data) => setUser(data.data))
      .catch(() => navigate("/login", { replace: true }));
  }, [navigate]);

  useEffect(() => {
    const mobileMedia = window.matchMedia("(max-width: 767px)");
    const closeOnMobile = (event) => {
      if (event.matches) setIsOpen(false);
    };

    closeOnMobile(mobileMedia);
    mobileMedia.addEventListener("change", closeOnMobile);
    return () => mobileMedia.removeEventListener("change", closeOnMobile);
  }, [setIsOpen]);

  function closeOnMobileSelection() {
    if (window.matchMedia("(max-width: 767px)").matches) {
      setIsOpen(false);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Close dashboard menu"
        className={`sidebar-overlay ${isOpen && "sidebar-overlay-open" }`}
        onClick={() => setIsOpen(false)}
      />
      <aside
        className={`sidebar ${isOpen ? "sidebar-open" : "sidebar-closed"}`}
        aria-label="Dashboard navigation"
      >
        <div className="sidebar-header">
          {isOpen ? (
            <h5 className="sidebar-title">Dashboard</h5>
          ) : (
            <h6 className="sidebar-title-collapsed">
              <span>Dash</span>
              <span>board</span>
            </h6>
          )}
          <button
            type="button"
            aria-label="Close dashboard menu"
            className="sidebar-close"
            onClick={() => setIsOpen(false)}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>

        <nav className="sidebar-nav">
          {links.map(
            (link, key) =>
              link.role.includes(user.role) && (
                <NavLink
                  key={key}
                  to={link.path}
                  onClick={closeOnMobileSelection}
                  className={({ isActive }) =>
                    `sidebar-link ${isOpen ? "" : "sidebar-link-collapsed"} ${
                      isActive ? "sidebar-link-active" : ""
                    }`
                  }
                >
                  <FontAwesomeIcon className="sidebar-link-icon" icon={link.icon} />
                  {isOpen && <span>{link.name}</span>}
                </NavLink>
              )
          )}
        </nav>
      </aside>
    </>
  );
}
