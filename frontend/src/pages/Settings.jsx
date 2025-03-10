// import { Box, Fade, Modal, Tooltip, Typography } from "@mui/material";
// import React, { useState } from "react";
// import Tabs from "@mui/material/Tabs";
// import Tab from "@mui/material/Tab";
// import ColorTheme from "./ColorTheme";
// import { colors, fonts, size } from "../ColorFont/color";
// import PrivacyPolicy from "./PrivacyPolicy";
// import TermsAndConditions from "./TermsAndCondition";
// import EditProfile from "./EditProfile";
// import FAQs from "./FAQs";
// import LanguageSelector from "../language/LanguageSelector";
// import FontTheme from "./FontTheme";
// import SignUp from "../auth/SignUp";
// import { Edit } from "lucide-react";

// function TabPanel(props) {
//   const { children, value, index, ...other } = props;

//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`simple-tabpanel-${index}`}
//       aria-labelledby={`simple-tab-${index}`}
//       {...other}
//     >
//       {value === index && <Box sx={{ marginTop: 3 }}>{children}</Box>}
//     </div>
//   );
// }

// function a11yProps(index) {
//   return {
//     id: `simple-tab-${index}`,
//     "aria-controls": `simple-tabpanel-${index}`,
//   };
// }

// const Settings = ({ userData }) => {
//   console.log("user data in setting page", userData);
//   const [value, setValue] = React.useState(0);

//   const [userDataForEdit, setUserDataForEdit] = useState(userData);

//   const [userDetails, setUserDetails] = useState(null);
//   const [purchasedPlans, setPurchasedPlans] = useState([]);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [isModalClosed, setIsModalClosed] = useState(false);
//   const handleEditClick = () => {
//     setShowEditModal(true);
//     setUserDataForEdit(userData);
//   };
//   const closeModal = () => {
//     setShowEditModal(false);
//     setIsModalClosed((prev) => !prev);
//   };
//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };
//   return (
//     <Box sx={{ width: "100%" }}>
//       <Typography
//         sx={{
//           fontFamily: fonts.poppins,
//           fontSize: size.title,
//           fontWeight: 600,
//           color: colors.primary_dark,
//           padding: "14px",
//           // marginBottom: 4,
//         }}
//       >
//         Settings
//       </Typography>
//       <Box sx={{ borderBottom: 1, borderColor: "divider", width: "100%" }}>
//         <Box
//           sx={{
//             width: "100%",
//             background: colors.primary_light,
//             display: "flex",
//             justifyContent: "center",
//           }}
//         >
//           <Tabs
//             value={value}
//             onChange={handleChange}
//             aria-label="basic tabs example"
//             sx={{
//               fontFamily: fonts.poppins,
//               fontWeight: 600,
//             }}
//           >
//             <Tab
//               sx={{ fontFamily: fonts.poppins, fontWeight: 600 }}
//               label="Themes"
//               {...a11yProps(0)}
//             />
//             <Tab
//               sx={{ fontFamily: fonts.poppins, fontWeight: 600 }}
//               label="Fonts"
//               {...a11yProps(1)}
//             />
//             <Tab
//               sx={{ fontFamily: fonts.poppins, fontWeight: 600 }}
//               label="Edit Profile"
//               {...a11yProps(2)}
//             />
//             <Tab
//               sx={{ fontFamily: fonts.poppins, fontWeight: 600 }}
//               label="Privacy Policy"
//               {...a11yProps(3)}
//             />
//             <Tab
//               sx={{ fontFamily: fonts.poppins, fontWeight: 600 }}
//               label="Terms & Conditions"
//               {...a11yProps(4)}
//             />
//             <Tab
//               sx={{ fontFamily: fonts.poppins, fontWeight: 600 }}
//               label="FAQ's"
//               {...a11yProps(5)}
//             />
//             <Tab
//               sx={{ fontFamily: fonts.poppins, fontWeight: 600 }}
//               label="Change Language"
//               {...a11yProps(6)}
//             />
//           </Tabs>
//         </Box>
//       </Box>

//       <TabPanel value={value} index={0}>
//         <ColorTheme />
//       </TabPanel>
//       <TabPanel value={value} index={1}>
//         <FontTheme />
//       </TabPanel>
//       <TabPanel value={value} index={2}>
//         {userData ? (
//           <>
//             <Box
//               sx={{
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <Typography
//                 sx={{
//                   fontFamily: fonts.poppins,
//                   fontSize: size.title,
//                   fontWeight: 600,
//                   color: colors.primary_dark,
//                   padding: "14px",
//                   // marginBottom: 4,
//                 }}
//               >
//                 Edit Profile
//               </Typography>

//               <Tooltip title="Edit">
//                 <Edit
//                   onClick={handleEditClick}
//                   sx={{ color: colors.primary_dark }}
//                 />
//               </Tooltip>
//             </Box>
//             <Modal
//               open={showEditModal}
//               onClose={closeModal}
//               // closeAfterTransition
//               // slots={{ backdrop: Backdrop }}
//               // slotProps={{
//               //   backdrop: {
//               //     timeout: 500,
//               //   },
//               // }}
//             >
//               <Fade in={showEditModal}>
//                 <Box sx={{ width: 400, margin: "auto", padding: 3 }}>
//                   <EditProfile
//                     userData={userDataForEdit} // Pass the data to the edit component
//                     closeModal={closeModal}
//                   />
//                 </Box>
//               </Fade>
//             </Modal>
//           </>
//         ) : (
//           <>
//             <Typography
//               sx={{
//                 fontFamily: fonts.poppins,
//                 fontSize: size.title,
//                 fontWeight: 600,
//                 color: colors.primary_dark,
//                 padding: "14px",
//                 // marginBottom: 4,
//               }}
//             >
//               Please Login to Edit Profile
//             </Typography>
//           </>
//         )}
//       </TabPanel>
//       <TabPanel value={value} index={3}>
//         <PrivacyPolicy />
//       </TabPanel>
//       <TabPanel value={value} index={4}>
//         <TermsAndConditions />
//       </TabPanel>
//       <TabPanel value={value} index={5}>
//         <FAQs />
//       </TabPanel>
//       <TabPanel value={value} index={6}>
//         <LanguageSelector />
//         <PrivacyPolicy />
//       </TabPanel>
//       <TabPanel value={value} index={3}>
//         <TermsAndConditions />
//       </TabPanel>
//     </Box>
//   );
// };

// export default Settings;

import React, { useState } from "react";
import ColorTheme from "./ColorTheme";
import { Button, Divider } from "@mui/material";
import { colors } from "../ColorFont/color";
import { Box } from "lucide-react";
import FontTheme from "./FontTheme";

const Settings = (isUserID, userData) => {
  const [openThemePopup, setOpenThemePopup] = useState(false);

  const userId = isUserID?.isUserID;
  console.log("User  ID:", userId);
  const handleThemePopup = () => {
    setOpenThemePopup(!openThemePopup);
  };

  return (
    <>
      <Divider />
      <ColorTheme userId={userId} />
      <Divider />
      <FontTheme userId={userId} />
    </>
  );
};

export default Settings;
