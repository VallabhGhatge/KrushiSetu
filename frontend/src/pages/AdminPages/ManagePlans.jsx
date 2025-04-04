import { Box, useMediaQuery, useTheme } from "@mui/material";
import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import BuyersPlan from "./BuyersPlan";
import SellerPlan from "./SellerPlan";
import FreePlans from "./FreePlans";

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
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const ManagePlans = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          overflowX: isMobile ? "auto" : "visible",
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="plan tabs"
          variant={isMobile ? "scrollable" : "standard"}
          scrollButtons={isMobile ? "auto" : false}
          sx={{
            "& .MuiTabs-flexContainer": {
              justifyContent: isMobile ? "start" : "center",
            },
          }}
        >
          <Tab label="Buyers Plan" />
          <Tab label="Sellers Plan" />
          <Tab label="Free Plans" />
        </Tabs>
      </Box>

      <Box sx={{ padding: isMobile ? 2 : 3 }}>
        {value === 0 && <BuyersPlan />}
        {value === 1 && <SellerPlan />}
        {value === 2 && <FreePlans />}
      </Box>
    </Box>
  );
};

export default ManagePlans;
