import { Box, Typography } from "@mui/material";
import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import ColorTheme from "./ColorTheme";
import { colors, fonts, size } from "../ColorFont/color";
import PrivacyPolicy from "./PrivacyPolicy";
import TermsAndConditions from "./TermsAndCondition";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ marginTop: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const Settings = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontSize: size.title,
          fontWeight: 600,
          color: colors.primary_dark,
          padding: "14px",
          marginBottom: 4,
        }}
      >
        Settings
      </Typography>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            background: colors.primary_light,
          }}
        >
          <Tab label="Theme" {...a11yProps(0)} />
          <Tab label="Edit Profile" {...a11yProps(1)} />
          <Tab label="Privacy Policy" {...a11yProps(2)} />
          <Tab label="Terms & Conditions" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <ColorTheme />
      </TabPanel>
      <TabPanel value={value} index={1}>
        Edit Profile
      </TabPanel>
      <TabPanel value={value} index={2}>
        <PrivacyPolicy />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <TermsAndConditions />
      </TabPanel>
    </Box>
  );
};

export default Settings;

// import React, { useState } from "react";
// import ColorTheme from "./ColorTheme";
// import { Button } from "@mui/material";
// import { colors } from "../ColorFont/color";

// const Settings = () => {
//   const [openThemePopup, setOpenThemePopup] = useState(false);

//   const handleThemePopup = () => {
//     setOpenThemePopup(!openThemePopup);
//   };

//   return (
//     <>
//       <Button sx={{backgroundImage:colors.button, marginBottom:5, width:'30%'}} variant="contained" onClick={handleThemePopup}>
//          Theme
//       </Button>
//       {openThemePopup && <ColorTheme />}
//     </>
//   );
// };

// export default Settings;
