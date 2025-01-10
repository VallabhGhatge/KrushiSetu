import React from "react";
import { Box, Paper } from "@mui/material";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import SellIcon from "@mui/icons-material/Sell";
import { colors, fonts } from "../ColorFont/color";

import { CurrencyRupee, WorkspacePremium } from "@mui/icons-material";

const PlansPricing = () => {
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: 5,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 35,
            fontWeight: 600,
            color: colors.primary_dark,
          }}
        >
          Pick your perfect plan
        </Typography>
      </Box>
      <Box
        sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 15,
            fontWeight: 500,
            marginBottom: 4,
            color: colors.primary_dark,
          }}
        >
          Get started in complete confidence. Our 30-day money-back guarantee
          means it's risk-free.
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          margin: 4,
          marginTop: 5,
        }}
      >
        <Paper
          sx={{
            padding: 2,
            width: "30%",
            display: "flex",
            flexDirection: "column",
            padding: 4,
            borderRadius: 5,
            border: "1px solid green",
            background: colors.background3,
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: 25,
              fontWeight: 600,
              marginBottom: 3,
              color: colors.primary_dark,
            }}
          >
            Basic
          </Typography>
          <Box
            sx={{
              marginBottom: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              fontFamily: fonts.poppins,
            }}
          >
            <Typography
              sx={{
                fontSize: 15,
                fontWeight: 500,
                fontFamily: fonts.poppins,
                color: colors.primary_dark,
              }}
            >
              Number of Contacts upto 15
            </Typography>
          </Box>
          <Typography
            sx={{
              display: "flex",
              flexDirection: "row",
              fontFamily: fonts.poppins,
              textDecoration: "line-through",
              marginTop: 3,
              color: "gray",
            }}
          >
            <CurrencyRupee sx={{ width: 15, color: "gray" }} />
            499.00
            <SellIcon sx={{ width: 15 }} />
          </Typography>
          <Box
            sx={{ display: "flex", alignItems: "center", flexDirection: "row" }}
          >
            <CurrencyRupee sx={{ color: colors.primary_dark }} />
            <Typography
              sx={{
                fontSize: 45,
                fontWeight: 600,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1,
                marginTop: 1,
                fontFamily: fonts.poppins,
                color: colors.primary_dark,
              }}
            >
              99.00
              <Typography sx={{ fontFamily: fonts.poppins }}>/Month</Typography>
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 5,
            }}
          >
            <Button
              variant="contained"
              sx={{
                width: "100%",
                backgroundImage: colors.button,
                borderRadius: 2,
              }}
            >
              Choose plan
            </Button>
          </Box>
          <Typography
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              fontSize: 14,
              marginTop: 3,
              color: "gray",
              fontFamily: fonts.poppins,
            }}
          >
            <CurrencyRupee sx={{ width: 16 }} />
            199/mo when you renew
          </Typography>
        </Paper>

        <Paper
          sx={{
            padding: 2,
            width: "30%",
            display: "flex",
            flexDirection: "column",
            padding: 4,
            borderRadius: 5,
            border: "1px solid green",
            background: colors.background3,
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: 25,
              fontWeight: 600,
              marginBottom: 3,
              color: colors.primary_dark,
            }}
          >
            Advanced
          </Typography>
          <Box
            sx={{
              marginBottom: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              fontFamily: fonts.poppins,
            }}
          >
            <Typography
              sx={{
                fontSize: 15,
                fontWeight: 590,
                fontFamily: fonts.poppins,
                color: colors.primary_dark,
              }}
            >
              Number of Contacts upto 25
            </Typography>
          </Box>
          <Typography
            sx={{
              display: "flex",
              flexDirection: "row",
              fontFamily: fonts.poppins,
              textDecoration: "line-through",
              marginTop: 3,
              color: "gray",
            }}
          >
            <CurrencyRupee sx={{ width: 15 }} />
            799.00
            <SellIcon sx={{ width: 15 }} />
          </Typography>
          <Box
            sx={{ display: "flex", alignItems: "center", flexDirection: "row" }}
          >
            <CurrencyRupee sx={{ color: colors.primary_dark }} />
            <Typography
              sx={{
                fontSize: 45,
                fontWeight: 600,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1,
                marginTop: 1,
                fontFamily: fonts.poppins,
                color: colors.primary_dark,
              }}
            >
              199.00
              <Typography sx={{ fontFamily: fonts.poppins }}>/Month</Typography>
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 5,
            }}
          >
            <Button
              variant="contained"
              sx={{
                width: "100%",
                backgroundImage: colors.button,
                borderRadius: 2,
              }}
            >
              Choose plan
            </Button>
          </Box>
          <Typography
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              fontSize: 14,
              marginTop: 3,
              color: "gray",
              fontFamily: fonts.poppins,
            }}
          >
            <CurrencyRupee sx={{ width: 16 }} />
            299/mo when you renew
          </Typography>
        </Paper>

        <Paper
          sx={{
            padding: 2,
            width: "30%",
            display: "flex",
            flexDirection: "column",
            padding: 4,
            borderRadius: 5,
            border: "1px solid green",
            background: colors.background3,
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: 25,
              fontWeight: 600,
              marginBottom: 3,
              color: colors.primary_dark,
            }}
          >
            Premium
            <WorkspacePremium />
          </Typography>
          <Box
            sx={{
              marginBottom: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              fontFamily: fonts.poppins,
            }}
          >
            <Typography
              sx={{
                fontSize: 15,
                fontWeight: 500,
                fontFamily: fonts.poppins,
                color: colors.primary_dark,
              }}
            >
              Number of Contacts upto 50
            </Typography>
          </Box>
          <Typography
            sx={{
              display: "flex",
              flexDirection: "row",
              fontFamily: fonts.poppins,
              textDecoration: "line-through",
              marginTop: 3,
              color: "gray",
            }}
          >
            <CurrencyRupee sx={{ width: 15 }} />
            999.00
            <SellIcon sx={{ width: 15 }} />
          </Typography>
          <Box
            sx={{ display: "flex", alignItems: "center", flexDirection: "row" }}
          >
            <CurrencyRupee sx={{ color: colors.primary_dark }} />
            <Typography
              sx={{
                fontSize: 45,
                fontWeight: 600,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 1,
                marginTop: 1,
                fontFamily: fonts.poppins,
                color: colors.primary_dark,
              }}
            >
              299.00
              <Typography sx={{ fontFamily: fonts.poppins }}>/Month</Typography>
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              marginTop: 5,
            }}
          >
            <Button
              variant="contained"
              sx={{
                width: "100%",
                backgroundImage: colors.button,
                borderRadius: 2,
              }}
            >
              Choose plan
            </Button>
          </Box>
          <Typography
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              fontSize: 14,
              marginTop: 3,
              color: "gray",
              fontFamily: fonts.poppins,
            }}
          >
            <CurrencyRupee sx={{ width: 16 }} />
            349/mo when you renew
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default PlansPricing;
