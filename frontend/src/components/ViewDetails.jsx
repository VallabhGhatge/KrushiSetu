import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import ConfettiExplosion from "react-confetti-explosion";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";


const ContactPopup = ({ open, onClose, contactNumber }) => {

  const [explode, setExplode] = useState(false);


  useEffect(() => {
    if (open) {
      setExplode(true);
      setTimeout(() => setExplode(false), 3000); // Confetti animation lasts 3 seconds
    }
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} sx={{ "& .MuiPaper-root": { borderRadius: 3, padding: 2, textAlign: "center", backgroundColor: "#f8f9fa" } }}>
    <Box sx={{ display: "flex", justifyContent: "center", marginTop: 2, position: "relative" }}>
      <CheckCircleIcon sx={{ fontSize: 60, color: "green" }} />
    </Box>
    {explode && (
      <Box sx={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)" }}>
        <ConfettiExplosion />
      </Box>
    )}
    <DialogTitle
      sx={{
        fontFamily: "Poppins",
        fontSize: 20,
        fontWeight: 600,
      }}
    >
      Contact Details
    </DialogTitle>
    <DialogContent>
      <Typography sx={{ fontFamily: "Poppins", fontWeight: 600, paddingLeft: 2 }}>
        Contact Number: {contactNumber || "N/A"}
      </Typography>
    </DialogContent>
    <DialogActions sx={{ justifyContent: "center", paddingBottom: 2 }}>
      <Button
        onClick={onClose}
        variant="contained"
        size="medium"
        sx={{ backgroundColor: "green", fontFamily: "Poppins", textTransform: "none" }}
      >
        OK
      </Button>
    </DialogActions>
  </Dialog>
  );
};

export default ContactPopup;
