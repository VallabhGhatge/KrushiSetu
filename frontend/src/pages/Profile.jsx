import React, { useEffect, useState } from "react";
import {
  Avatar,
  Typography,
  Button,
  Paper,
  Box,
  Skeleton,
  Stack,
  TextField,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../auth/firebase-config/firebase";
import { useTranslation } from "react-i18next";
import EditIcon from "@mui/icons-material/Edit";
import LogoutIcon from '@mui/icons-material/Logout';
import { colors,fonts } from '../ColorFont/color';

const Profile = ({userData}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserDetails({
        username: user.displayName || "User",
        email: user.email || "N/A",
        phoneNumber: user.phoneNumber || "N/A",
        photoURL: user.photoURL,
      });

    }
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      window.location.reload();

      navigate("/home");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  if (!userDetails) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: 5,
            borderBottom: "1px solid gray",
            width: "100%",
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 50,
              width: "100%",
              marginBottom: 5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 50,
                }}
              >
                <Button>
                <Skeleton variant="text" sx={{width:80, height:40}}/>
                </Button>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Skeleton variant="text" sx={{width:200, height:50}}/>
                <Skeleton variant="text" sx={{width:200, height:50}}/>
                </Box>
              </Box>
              <Avatar>
               <Skeleton variant="circular" sx={{ width: 60, height: 60 }}/>
              </Avatar>
            </Box>
          </Box>
            <>
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 5,
                  }}
                >
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
  
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
  
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
                </Box>
  
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 5,
                  }}
                >
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
  
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
  
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
                </Box>
  
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 5,
                  }}
                >
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
  
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
  
                  <Box>
                    <Skeleton sx={{width:200,height:100}}/>
                  </Box>
                </Box>
              </Box>
            </>
  
          <Button>
           <Skeleton sx={{width:100, height:50}}/>
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 5,
          borderBottom: "1px solid gray",
          width: "100%",
          height: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 50,
            width: "100%",
            marginBottom: 5,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 50,
              }}
            >
              <Button
                variant="contained"
                sx={{   backgroundImage:colors.button, gap: 1,fontFamily:fonts.poppins }}
              >
                Edit
                <EditIcon sx={{ width: 20 }} />
              </Button>
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Typography
                  sx={{ fontSize: 20, color:colors.primary_dark, fontWeight: 600,fontFamily:fonts.poppins }}
                >
                  {t("welcome")}, {userDetails.username}
                </Typography>
                <Typography sx={{ fontSize: 13,fontFamily:fonts.poppins }}>
                  {t("email")}: {userDetails.email}
                </Typography>
              </Box>
            </Box>
            <Avatar
              src={userDetails.photoURL}
              sx={{ width: 50, height: 50, mb: 2,  display:'flex',justifyContent:'center', alignItems:'center'}}
            >
              {userDetails.username.charAt(0).toUpperCase()}
            </Avatar>
          </Box>
        </Box>

        {userData && (
          <>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 5,
                }}
              >
                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}> {t("firstname")}</Typography>
                  <Typography>
                    <TextField
                      value={userData.firstName}
                      disabled
                      size="small"
                    />
                  </Typography>
                </Typography>

                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("lastname")}</Typography>
                  <Typography>
                    <TextField
                      value={userData.lastName}
                      disabled
                      size="small"
                    />
                  </Typography>
                </Typography>

                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("phone")}</Typography>
                  <Typography>
                    <TextField
                      value={userData.phoneNumber}
                      disabled
                      size="small"
                    />
                  </Typography>
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 5,
                }}
              >
                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("country")}</Typography>
                  <Typography>
                    <TextField value={userData.country} disabled size="small" />
                  </Typography>
                </Typography>

                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("state")}</Typography>
                  <Typography>
                    <TextField value={userData.state} disabled size="small" />
                  </Typography>
                </Typography>

                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("tahsil")}</Typography>
                  <Typography>
                    <TextField value={userData.tahsil} disabled size="small" />
                  </Typography>
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 5,
                }}
              >
                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("gender")}</Typography>
                  <Typography>
                    <TextField value={userData.gender} disabled size="small" />
                  </Typography>
                </Typography>

                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("role")}</Typography>
                  <Typography>
                    <TextField value={userData.role} disabled size="small" />
                  </Typography>
                </Typography>

                <Typography>
                  <Typography sx={{fontFamily:fonts.poppins, color:colors.text}}>{t("age")}</Typography>
                  <Typography>
                    <TextField value={userData.age} disabled size="small" />
                  </Typography>
                </Typography>
              </Box>
            </Box>
          </>
        )}

        <Button
          variant="contained"
          color="error"
          sx={{ mt: 2 }}
          onClick={handleSignOut}
          style={{ marginRight: 710, gap:5,fontFamily:fonts.poppins }}
        >
          {t("signout")}<LogoutIcon/>
        </Button>
      </Paper>
    </Box>
  );
};

export default Profile;
