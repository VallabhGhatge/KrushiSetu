import { Box } from "@mui/material";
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
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Buyers Plan" {...a11yProps(0)} />
          <Tab label="Sellers Plan" {...a11yProps(1)} />
          <Tab label="Free Plans" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <BuyersPlan />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <SellerPlan />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <FreePlans/>
      </TabPanel>
    </Box>
  );
};

export default ManagePlans;
