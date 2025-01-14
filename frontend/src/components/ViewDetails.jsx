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

const ContactPopup = ({ open, onClose, contactNumber }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Contact Details</DialogTitle>
      <DialogContent>
        <Typography variant="body1">
          Contact Number: {contactNumber || "N/A"}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ContactPopup;
