"use client";

import { useState } from "react";

import TopBar from "./header/TopBar";
import MainHeader from "./header/MainHeader";
import MobileHeader from "./header/MobileHeader";
import MobileDrawer from "./header/MobileDrawer";
import CategoryNavbar from "./header/CategoryNavbar";

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      <header className="sticky top-0 z-50 bg-white shadow-sm">

        {/* Desktop */}

        <div className="hidden lg:block">
          <TopBar />
          <MainHeader
            onMenuClick={() => setDrawerOpen(true)}
          /> 
          <CategoryNavbar />
        </div>

        {/* Mobile */}

        <div className="lg:hidden">
          <MobileHeader
            onMenuClick={() => setDrawerOpen(true)}
          />
        </div>

      </header>
    </>
  );
};

export default Header;