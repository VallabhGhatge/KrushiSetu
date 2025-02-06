import React, { useState, useEffect } from "react";
import { Box, Paper, Typography, Button, TextField, Grid } from "@mui/material";

const FreePlans = () => {
  const [defaultValues, setDefaultValues] = useState({});
  const [loading, setLoading] = useState(true);
  const [freePlans, setFreePlans] = useState({});

  useEffect(() => {
    const fetchDefaultValues = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/default-values`
        );
        const data = await response.json();
        setDefaultValues(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDefaultValues();
    fetchFreePlans();
  }, [freePlans]);

  const fetchFreePlans = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/get-default-values`
      );
      const data = await response.json();
      setFreePlans(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:5000/api/default-values`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(defaultValues),
      });
      const data = await response.json();
      setDefaultValues(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Box sx={{ margin: "20px" }}>
      <Typography variant="h4">Free Plans</Typography>
      <Paper sx={{ padding: "20px", marginTop: "20px" }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="No of Contacts"
              value={defaultValues.noOfContacts}
              onChange={(e) =>
                setDefaultValues({
                  ...defaultValues,
                  noOfContacts: e.target.value,
                })
              }
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Sponsored Hours"
              value={defaultValues.sponsoredHours}
              onChange={(e) =>
                setDefaultValues({
                  ...defaultValues,
                  sponsoredHours: e.target.value,
                })
              }
              fullWidth
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" onClick={handleUpdate}>
              Update
            </Button>
          </Grid>
        </Grid>
        <p>{freePlans.noOfContacts}</p>
        <p>{freePlans.sponsoredHours}</p>
      </Paper>
    </Box>
  );
};

export default FreePlans;
