import React from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { colors, fonts, size } from "../ColorFont/color";

const ContactPopup = ({ open, onClose, contactNumber }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle
        sx={{
          fontFamily: fonts.poppins,
          fontSize: size.title,
          fontWeight: 600,
          color: colors.primary_dark,
        }}
      >
        Contact Details
      </DialogTitle>
      <DialogContent>
        <Typography
          sx={{ fontFamily: fonts.poppins, fontWeight: 600, paddingLeft: 2 }}
        >
          Contact Number :{contactNumber || "N/A"}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          variant="contained"
          size="small"
          sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ContactPopup;
