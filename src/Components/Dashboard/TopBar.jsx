import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext } from "react";
import { Menu } from "../../Context/MenuContext";


export default function TopBar() {
  const menu = useContext(Menu);
  const setIsOpen = menu.setIsOpen;

  return (
    <div className="top-bar">
      <h5 className="top-bar-name">dashboard</h5>
      <button
        type="button"
        aria-label="Toggle dashboard menu"
        aria-expanded={menu.isOpen}
        className="dashboard-menu-button"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <FontAwesomeIcon icon={faBars} />
      </button>
    </div>
  );
}
