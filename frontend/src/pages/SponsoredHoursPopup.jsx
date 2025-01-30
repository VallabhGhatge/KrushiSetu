import React, { useState } from "react";
import { Modal, Button, TextField, Typography } from "@mui/material";
import { url } from "../ConstUrl/Url";
const SponsoredHoursPopup = ({ open, onClose, user, plot, onUpdateUser }) => {
  const [hours, setHours] = useState("");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [error, setError] = useState(null);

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
        fetch(`${url}/api/assign-sponsor-hours`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: user._id,
            plotId: plot._id,
            sponsoredHours: hours,
            startDate: startDate,
            startTime: startTime,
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
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          background: "#fff",
          padding: 20,
          borderRadius: 10,
        }}
      >
        <Typography variant="h6">Sponsor Hours</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Hours"
            type="number"
            value={hours}
            onChange={(event) => setHours(event.target.value)}
          />
          <TextField
            label="Start Date (YYYY-MM-DD)"
            type="text"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
          />
          <TextField
            label="Start Time (HH:mm)"
            type="text"
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
          />
          {error && <Typography color="error">{error}</Typography>}
          <Button variant="contained" type="submit" onClick={handleSubmit}>
            Submit
          </Button>
        </form>
      </div>
    </Modal>
  );
};

export default SponsoredHoursPopup;
