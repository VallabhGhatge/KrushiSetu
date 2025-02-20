import React, { useState } from "react";
import ColorTheme from "./ColorTheme";

const Settings = () => {
  const [openThemePopup, setOpenThemePopup] = useState(false);

  const handleThemePopup = () => {
    setOpenThemePopup(!openThemePopup);
  };

  return (
    <>
      <button type="button" onClick={handleThemePopup}>
        change theme
      </button>
      {openThemePopup && <ColorTheme />}
    </>
  );
};

export default Settings;
