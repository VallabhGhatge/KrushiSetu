import React, { useState } from "react";
import { Modal, Button, TextField, Typography } from "@mui/material";

const SponsoredHoursPopup = ({ open, onClose, user, plot, onUpdateUser }) => {
  const [hours, setHours] = useState("");
  const [error, setError] = useState(null);
  const handleSubmit = (event) => {
    event.preventDefault();
    if (hours > user.sponseredHours) {
      setError("You cannot sponsor more hours than you have available.");
      return;
    }
    // Update user database with new sponsored hours
    fetch("http://localhost:5000/api/users/edit-hrs/" + user._id, {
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
        fetch(
          "http://localhost:5000/api/plots/update-remaining-hrs/" + plot._id,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sponsoredHoursRemaining: parseInt(hours) }),
          }
        )
          .then((response) => response.json())
          .then((data) => {
            console.log("Updated plot data:", data);
          })
          .catch((error) => console.error(error));
        onClose();
      })
      .catch((error) => console.error(error));
  };
  const startTimer = (initialHours) => {
    let hoursRemaining = initialHours;
    const timer = setInterval(() => {
      if (hoursRemaining > 0) {
        hoursRemaining--;
        // Update plot database with sponsored hours remaining
        fetch("http://localhost:5000/api/plots/" + plot._id, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sponsoredHoursRemaining: hoursRemaining }),
        })
          .then((response) => response.json())
          .catch((error) => console.error(error));
      } else {
        clearInterval(timer);
      }
    }, 3600000); // 1 hour interval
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
