import React, { useState } from "react";
import {
  Modal,
  Button,
  TextField,
  Typography,
  Grid,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import { url } from "../ConstUrl/Url";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { colors, fonts, size } from "../ColorFont/color";
import { Close } from "@mui/icons-material";
const SponsoredHoursPopup = ({ open, onClose, user, plot, onUpdateUser }) => {
  const [hours, setHours] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [error, setError] = useState(null);
  const [value, setValue] = React.useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (hours > user.sponseredHours) {
      setError("You cannot sponsor more hours than you have available.");
      return;
    }

    // Ensure date and time are selected
    if (!date || !time) {
      setError("Please select both date and time.");
      return;
    }

    // Format the date and time
    const formattedDate = date.format("YYYY-MM-DD"); // Use dayjs or moment for formatting
    const formattedTime = time.format("HH:mm");

    // Update user database with new sponsored hours
    fetch(`${url}/api/users/edit-hrs/` + user._id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Methods": "PUT",
        "Access-Control-Allow-Origin": "https://krushisetu.com",
      },
      body: JSON.stringify({ sponseredHours: user.sponseredHours - hours }),
    })
      .then((response) => response.json())
      .then((data) => {
        // Update user state with new sponsored hours
        const newUserData = { ...user, sponseredHours: data.sponseredHours };
        onUpdateUser(newUserData);

        // Update plot database with sponsored hours
        fetch(`${url}/api/assign-sponsor-hours`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user._id,
            plotId: plot._id,
            sponsoredHours: hours,
            startDate: formattedDate,
            startTime: formattedTime,
          }),
        })
          .then((response) => response.json())
          .then((data) => {
            console.log("Updated plot data:", data);
          })
          .catch((error) => console.error(error));

        onClose();
      })
      .catch((error) => console.error(error));
  };
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 4 }, // Adjust the value for desired roundness
      }}
    >
      <DialogTitle sx={{ padding: "14px", position: "relative" }}>
        <Typography
          sx={{
            fontWeight: 600,
            fontFamily: fonts.poppins,
            fontSize: size.title,
            color: colors.primary_dark,
          }}
        >
          Sponsor Hours
        </Typography>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ padding: "14px" }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Hours"
                type="number"
                value={hours}
                onChange={(event) => setHours(event.target.value)}
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label="Select Date"
                  value={date}
                  onChange={(newDate) => setDate(newDate)}
                  PopperProps={{ disablePortal: true }}
                  slotProps={{ textField: { fullWidth: true } }}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                  label="Select Time"
                  value={time}
                  onChange={(newTime) => setTime(newTime)}
                  PopperProps={{ disablePortal: true }}
                  slotProps={{ textField: { fullWidth: true } }}
                />
              </LocalizationProvider>
            </Grid>
            {error && (
              <Grid item xs={12}>
                <Typography color="error">{error}</Typography>
              </Grid>
            )}
          </Grid>
        </form>
      </DialogContent>
      <DialogActions sx={{ padding: "16px" }}>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            fontFamily: fonts.poppins,
            backgroundImage: colors.button,
            padding: "8px 20px",
            borderRadius: 2,
            textTransform: "none",
          }}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SponsoredHoursPopup;
