import { Avatar, Box, Paper, Skeleton, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { colors, fonts, size } from "../../ColorFont/color";

const ListSellers = () => {
  const [sellers, setSellers] = useState([]); // State to store the list of sellers
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle errors

  // Fetch sellers from the backend
  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/seller");
        if (!response.ok) {
          throw new Error("Failed to fetch sellers");
        }
        const data = await response.json();
        setSellers(data); // Update the sellers state with the fetched data
      } catch (error) {
        setError(error.message); // Set error message if something goes wrong
      } finally {
        setLoading(false); // Set loading to false after the request completes
      }
    };

    fetchSellers();
  }, []);

  // Display loading state
  if (loading) {
    return (
      <Box sx={{ margin: "20px" }}>
        <Skeleton variant="text" sx={{ width: 300, height: 40, marginBottom:5 }} />
       
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
  
              <Box sx={{ width: "28%", display:'flex',flexDirection:'row', justifyContent:'center',alignItems:'center', gap:10 }}>
                <Paper
                  elevation={4}
                  sx={{
                    padding: 2,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="circular" sx={{ width: 50, height: 50 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                </Paper>

                <Paper
                  elevation={4}
                  sx={{
                    padding: 2,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="circular" sx={{ width: 50, height: 50 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                </Paper>


                <Paper
                  elevation={4}
                  sx={{
                    padding: 2,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="circular" sx={{ width: 50, height: 50 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                </Paper>
              </Box>
            
          </Box>
        
      </Box>
    );
  }

  // Display error message if there's an error
  if (error) {
    return <div>Error: {error}</div>;
  }

  // Display the list of sellers
  return (
    <Box sx={{background:colors.background3}}>
    <Box sx={{ margin: "20px" }}>
      <Typography
        sx={{
          fontFamily: fonts.poppins,
          fontSize: size.title,
          color: colors.primary_dark,
          fontWeight: 600,
          marginBottom: 4,
        }}
      >
        Seller Lists
      </Typography>
      {sellers.length > 0 ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
          }}
        >
          {sellers.map((seller) => (
            <Box key={seller._id} sx={{ width: "25%" }}>
              <Paper
                elevation={4}
                sx={{
                  padding: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  // backgroundImage:colors.button1,
                  borderRadius:3
                }}
              >
                <Avatar sx={{ marginBottom: 1, width: 80, height: 80 }} />
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.subtitle,
                    color: colors.primary_dark,
                    marginBottom: 1,
                    fontWeight:600
                  }}
                >
                  {seller.firstName} {seller.lastName}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                  }}
                >
                  {seller.email}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                  }}
                >
                  {seller.phoneNumber}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    marginBottom: 1,
                  }}
                >
                  {seller.state}, {seller.country}
                </Typography>
              </Paper>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography>No sellers found.</Typography>
      )}
    </Box>
    </Box>
  );
};

export default ListSellers;
