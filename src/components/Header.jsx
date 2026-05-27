import { FiSearch, FiMenu } from "react-icons/fi";

import { FaRegUserCircle } from "react-icons/fa";

import { GiDiamondHard } from "react-icons/gi";

function Header() {
  return (
    <div className="header">
      <div className="search-box">
        <input type="text" placeholder="Find influencers to collaborate with" />

        <FiSearch />
      </div>

      <div className="header-right">
        <button className="upgrade-btn">
          <GiDiamondHard className="upgrade-icon" />
          Upgrade
        </button>

        <button className="campaign-btn">+ Create Campaign</button>

        <div className="icon-box">
          <FaRegUserCircle className="header-icon user-blue" />

          <FiMenu className="header-icon" />
        </div>
      </div>
    </div>
  );
}

export default Header;
