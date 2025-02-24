import React, { useState } from "react";
import ColorTheme from "./ColorTheme";
import { Button } from "@mui/material";
import { colors } from "../ColorFont/color";

const Settings = () => {
  const [openThemePopup, setOpenThemePopup] = useState(false);

  const handleThemePopup = () => {
    setOpenThemePopup(!openThemePopup);
  };

  return (
    <>
      <Button sx={{backgroundImage:colors.button, marginBottom:5, width:'30%'}} variant="contained" onClick={handleThemePopup}>
         Theme
      </Button>
      {openThemePopup && <ColorTheme />}
    </>
  );
};

export default Settings;
