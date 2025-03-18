import React from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Button,
  useTheme,
} from "@mui/material";
import {
  EmojiObjects,
  ThumbUp,
  VerifiedUser,
  LocalShipping,
  MonetizationOn,
  FeaturedPlayList,
} from "@mui/icons-material"; // Material-UI Icons
import { colors, fonts, size } from "../ColorFont/color";

const About = () => {
  return (
    <Box
      sx={{
        backgroundColor: colors.background3,
        padding:"20px", // Adjust padding for mobile
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          textAlign: "center"
        }}
      >
        <Typography sx={{fontFamily:fonts.poppins, fontSize:size.title, fontWeight:600, textAlign:'start', color:colors.primary_dark}}>About Us</Typography>
        {/* Hero Section */}
        <Box
          sx={{
            color: colors.primary_dark,
            textAlign: "center",
            mb: { xs: 4, sm: 8 }, // Adjust margin for mobile
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontFamily: fonts.poppins,
              fontSize: { xs: 28, sm: 40 }, // Adjust font size for mobile
            }}
          >
            Empowering Farmers, Connecting Buyers
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.subtitle,
              mt: 1, // Add margin top for spacing
            }}
          >
            The Future of Agriculture Starts Here!
          </Typography>
        </Box>

        {/* Who We Are Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" }, // Stack vertically on mobile
            justifyContent: "space-between",
            alignItems: "center",
            gap: { xs: 4, sm: 10 }, // Adjust gap for mobile
            mb: { xs: 4, sm: 8 }, // Adjust margin for mobile
          }}
        >
          <Box sx={{ flex: 1, maxWidth: { xs: "100%", sm: "50%" } }}>
            <Typography
              sx={{
                color: colors.primary_dark,
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: { xs: 24, sm: 30 }, // Adjust font size for mobile
                textAlign: { xs: "center", sm: "start" }, // Center text on mobile
              }}
            >
              Who we are?
            </Typography>
            <Typography
              sx={{
                color: colors.text,
                mb: 2,
                fontFamily: fonts.poppins,
                fontSize: size.text,
                textAlign: { xs: "center", sm: "start" }, // Center text on mobile
              }}
            >
              We are a team of passionate individuals with deep roots in the
              agricultural and technology sectors. Our founder, coming from a
              farmer’s family, understands the challenges farmers face in
              selling their crops at the right price. Leveraging technology and
              digital innovation, we aim to eliminate middlemen and create a
              direct, transparent, and profitable ecosystem for farmers and
              buyers.
            </Typography>
          </Box>
          <Box sx={{ flex: 1, maxWidth: { xs: "100%", sm: "50%" } }}>
            <img
              src="AU2.jpg" // Replace with your image URL
              alt="Who We Are"
              style={{
                width: "100%",
                borderRadius: "16px",
                boxShadow: "1px 1px 10px rgba(0,0,0,0.2)",
              }}
            />
          </Box>
        </Box>

        {/* What We Do Section */}
        <Box sx={{ mb: { xs: 4, sm: 8 }, mt: { xs: 4, sm: 8 } }}>
          <Typography
            sx={{
              fontWeight: 600,
              color: colors.primary_dark,
              textAlign: "center",
              mb: 4,
              fontSize: { xs: 24, sm: 30 }, // Adjust font size for mobile
              fontFamily: fonts.poppins,
            }}
          >
            What we Do?
          </Typography>

          <Grid container spacing={3} justifyContent="center">
            {[
              {
                icon: <FeaturedPlayList fontSize="large" />,
                title: "Crop Listings",
                description:
                  "Farmers can list their crops with full details like quantity, location, and harvest time.",
              },
              {
                icon: <VerifiedUser fontSize="large" />,
                title: "Verified Contacts",
                description:
                  "We offer verified contacts, ensuring trust and quality in every transaction.",
              },
              {
                icon: <LocalShipping fontSize="large" />,
                title: "Seamless Services",
                description:
                  "Additional services like transportation, packaging, and skilled labor make the trading process seamless.",
              },
              {
                icon: <MonetizationOn fontSize="large" />,
                title: "Fair Pricing",
                description:
                  "Farmers list for free, and buyers get direct contacts with simple subscription plans.",
              },
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition:
                      "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                    backgroundColor: colors.background3,
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "1px 1px 10px gray",
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      textAlign: "center",
                    }}
                  >
                    <Box sx={{ color: colors.primary_dark, mb: 2 }}>
                      {item.icon}
                    </Box>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: colors.primary_dark,
                        mb: 2,
                        fontFamily: fonts.poppins,
                        fontSize: size.label,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: colors.text,
                        fontSize: size.formLabel,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Why Choose KrushiSetu Section */}
        <Box mb={{ xs: 4, sm: 8 }}>
          <Typography
            gutterBottom
            sx={{
              fontWeight: 600,
              color: colors.primary_dark,
              textAlign: "center",
              mb: 4,
              fontFamily: fonts.poppins,
              fontSize: { xs: 24, sm: 30 }, // Adjust font size for mobile
            }}
          >
            Why Choose KrushiSetu?
          </Typography>
          <Grid container spacing={3} justifyContent="center">
            {[
              {
                icon: "🚀",
                title: "Direct Connections",
                description:
                  "No middlemen, ensuring better profits for farmers and better deals for buyers.",
              },
              {
                icon: "📱",
                title: "User-Friendly Platform",
                description:
                  "Easy-to-use website and mobile app for quick registrations and transactions.",
              },
              {
                icon: "💰",
                title: "Affordable & Transparent Pricing",
                description:
                  "Farmers list for free, and buyers get direct contacts with simple subscription plans.",
              },
              {
                icon: "🌱",
                title: "Agricultural Growth & Innovation",
                description:
                  "We empower rural farmers with digital tools and market insights to help them grow their business.",
              },
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition:
                      "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                    backgroundColor: colors.background3,
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "1px 1px 10px gray",
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      textAlign: "center",
                    }}
                  >
                    <Typography
                      variant="h4"
                      component="h3"
                      sx={{
                        mb: 2,
                        color: colors.primary_dark,
                      }}
                    >
                      {item.icon}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: colors.primary_dark,
                        mb: 2,
                        fontFamily: fonts.poppins,
                        fontSize: size.label,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: colors.text,
                        fontFamily: fonts.poppins,
                        fontSize: size.formLabel,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Vision & Mission Section */}
        <Grid container spacing={{ xs: 3, sm: 6 }} mb={{ xs: 4, sm: 8 }}>
          <Grid item xs={12} md={6}>
            <Typography
              sx={{
                fontWeight: 600,
                color: colors.primary_dark,
                fontFamily: fonts.poppins,
                fontSize: { xs: 24, sm: 30 }, // Adjust font size for mobile
              }}
            >
              Our Vision
            </Typography>
            <Typography
              sx={{
                color: colors.text,
                fontFamily: fonts.poppins,
                fontSize: size.text,
              }}
            >
              To digitize and revolutionize Indian agriculture, making it
              profitable, efficient, and transparent for every farmer and buyer.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography
              sx={{
                fontWeight: 600,
                color: colors.primary_dark,
                fontFamily: fonts.poppins,
                fontSize: { xs: 24, sm: 30 }, // Adjust font size for mobile
              }}
            >
              Our Mission
            </Typography>
            <Typography
              sx={{
                color: colors.text,
                fontFamily: fonts.poppins,
                fontSize: size.text,
              }}
            >
              To become India’s leading agritech platform, connecting millions
              of farmers to a wide network of buyers, exporters, and businesses,
              ensuring fair trade and sustainable growth.
            </Typography>
          </Grid>
        </Grid>

        {/* Call to Action Section */}
        <Box
          sx={{
            color: colors.primary_dark,
            padding: 2,
            borderRadius: 2,
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontFamily: fonts.poppins,
              fontSize: { xs: 28, sm: 40 }, // Adjust font size for mobile
            }}
          >
            Join Us in This Revolution!
          </Typography>
          <Typography
            sx={{
              mb: 4,
              fontFamily: fonts.poppins,
              color: colors.text,
              fontSize: size.text,
            }}
          >
            Be part of a movement that transforms agriculture and empowers
            farmers with the power of technology. Whether you’re a farmer
            looking for the best buyers or a business seeking quality produce
            directly from farms, KrushiSetu is your trusted partner.
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundImage: colors.button,
              fontWeight: 600,
              padding: "8px 20px",
              borderRadius: 2,
              textTransform: "none",
            }}
          >
            Get Started
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default About;