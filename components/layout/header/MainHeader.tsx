"use client";

import Logo from "./Logo";
import DeliveryLocation from "./DeliveryLocation";
import HeaderSearch from "./HeaderSearch";
import HeaderIcons from "./HeaderIcons";

interface Props {
  onMenuClick: () => void;
}

const MainHeader = ({ onMenuClick }: Props) => {
  return (
    <div className="border-b border-gray-200 bg-white">

      <div className="mx-auto flex h-[78px] max-w-7xl items-center gap-6 px-4">

        {/* Logo */}

        <Logo />

        {/* Delivery */}

        <DeliveryLocation />

        {/* Search */}

        <div className="flex-1">
          <HeaderSearch />
        </div>

        {/* Icons */}

        <HeaderIcons onMenuClick={onMenuClick} />

      </div>

    </div>
  );
};

export default MainHeader;