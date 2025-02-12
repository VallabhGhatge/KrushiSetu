import React, { useState } from "react";
import { Modal, Button, TextField, Typography, Grid, Box } from "@mui/material";
import { url } from "../ConstUrl/Url";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";

import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { colors, fonts, size } from "../ColorFont/color";
const SponsoredHoursPopup = ({ open, onClose, user, plot, onUpdateUser }) => {
  const [hours, setHours] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [error, setError] = useState(null);
  const [value, setValue] = React.useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (hours > user.sponseredHours) {
      setError("You cannot sponsor more hours than you have available.");
      return;
    }

    // Update user database with new sponsored hours
    fetch(`${url}/api/users/edit-hrs/` + user._id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sponseredHours: user.sponseredHours - hours }),
    })
      .then((response) => response.json())
      .then((data) => {
        // Update user state with new sponsored hours
        const newUserData = { ...user, sponseredHours: data.sponseredHours };
        onUpdateUser(newUserData);

        // Update plot database with sponsored hours
        // fetch(`${url}/api/assign-sponsor-hours`, {
        // fetch(`http://localhost:5000/api/assign-sponsor-hours`, {
        fetch(`${url}/api/assign-sponsor-hours`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user._id,
            plotId: plot._id,
            sponsoredHours: hours,
            startDate: startDate.toISOString().split("T")[0],
            startTime: startDate.toLocaleTimeString("en-GB", {
              hour: "2-digit",
              minute: "2-digit",
            }),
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
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500,
          bgcolor: "background.paper",
          // boxShadow: 24,
          p: "14px",
          borderRadius: 2,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            fontWeight: 600,
            color: colors.primary_dark,
            marginBottom: 2,
          }}
        >
          Sponsor Hours
        </Typography>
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
                  value={value}
                  onChange={(newValue) => setValue(newValue)}
                  fullWidth
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} sm={6}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                  label="Select Time"
                  value={value}
                  onChange={(newValue) => setValue(newValue)}
                  fullWidth
                />
              </LocalizationProvider>
            </Grid>
            {error && (
              <Grid item xs={12}>
                <Typography color="error">{error}</Typography>
              </Grid>
            )}
            <Grid item xs={12} sx={{ textAlign: "right" }}>
              <Button
                variant="contained"
                type="submit"
                sx={{
                  fontFamily: fonts.poppins,
                  backgroundImage: colors.button,
                }}
              >
                Submit
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Modal>
  );
};

export default SponsoredHoursPopup;
