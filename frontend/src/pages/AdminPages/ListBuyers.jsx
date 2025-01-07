import React, { useEffect, useState } from "react";
import { Paper, Typography, Box, List, ListItem, Divider } from "@mui/material";

const ListBuyers = () => {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBuyers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/:role");
        if (!response.ok) {
          throw new Error("Failed to fetch buyers.");
        }
        const data = await response.json();
        setBuyers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBuyers();
  }, []);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  return (
    <Box sx={{ padding: "20px" }}>
      <Paper elevation={3} sx={{ padding: "20px", borderRadius: "12px" }}>
        <Typography variant="h5" gutterBottom>
          Buyers List
        </Typography>
        <List>
          {buyers.length > 0 ? (
            buyers.map((buyer) => (
              <React.Fragment key={buyer._id}>
                <ListItem>
                  <Typography variant="body1">
                    <strong>Name:</strong> {buyer.firstName} {buyer.lastName}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Email:</strong> {buyer.email}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Phone:</strong> {buyer.phoneNumber}
                  </Typography>
                </ListItem>
                <Divider />
              </React.Fragment>
            ))
          ) : (
            <Typography>No buyers found.</Typography>
          )}
        </List>
      </Paper>
    </Box>
  );
};

export default ListBuyers;
