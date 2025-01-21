import React, { useEffect, useState } from "react";
import { Avatar, Box, Paper, Skeleton, Typography } from "@mui/material";
import { colors, fonts, size } from "../../ColorFont/color";
import { AccountCircle } from "@mui/icons-material";

const ListBuyers = () => {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBuyers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/buyer");
        if (!response.ok) {
          throw new Error("Failed to fetch buyers");
        }
        const data = await response.json();
        setBuyers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBuyers();
  }, []);

  if (loading) {
    return (
      <>
        <Box sx={{ margin: "20px" }}>
          <Skeleton variant="rectangular" sx={{ width: 300, height: 40, marginBottom:5 }} />

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ width: "28%", display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', gap:10 }}>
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
        
      </>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <Box sx={{ margin: "20px" }}>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: size.title,
            color: colors.primary_dark,
            marginBottom: 4,
          }}
        >
          Buyer Lists
        </Typography>

        {buyers.length > 0 ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            {buyers.map((buyer) => (
              <Box key={buyer._id} sx={{ width: "28%" }}>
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
                  <Avatar sx={{ marginBottom: 1 }} />
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.subtitle,
                      color: colors.primary_dark,
                      marginBottom: 1,
                    }}
                  >
                    {buyer.firstName} {buyer.lastName}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      marginBottom: 1,
                    }}
                  >
                    {buyer.email}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      marginBottom: 1,
                    }}
                  >
                    {buyer.phoneNumber}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: fonts.poppins,
                      fontSize: size.formLabel,
                      marginBottom: 1,
                    }}
                  >
                    {buyer.state}, {buyer.country}
                  </Typography>
                </Paper>
              </Box>
            ))}
          </Box>
        ) : (
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              color: colors.primary_dark,
            }}
          >
            No buyer found.
          </Typography>
        )}
      </Box>
    </>
  );
};

export default ListBuyers;
