import * as React from "react";
import { Box, Typography, Card, CardContent, Grid } from "@mui/material";
import { fontGrid } from "@mui/material/styles/cssUtils";
import { colors, fonts, size } from "../ColorFont/color";

const card = <React.Fragment></React.Fragment>;

const About = () => {
  return (
    <Box sx={{padding:'14px'}}>
      {/* About Us Section */}
      <Typography sx={{ fontWeight: 600,fontFamily:fonts.poppins, fontSize:size.title, color:colors.primary_dark }}>
        About Us
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <img
          src="AUmain.jpg"
          alt="Farm"
          style={{ width: "100%",height:'70vh', borderRadius: 10 }}
        />
      </Box>

      {/* Straight from the Farm Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          mt: 6,
        }}
      >
        <Box>
          <img
            src="AU2.jpg"
            alt="Farmer"
            style={{
              width: "100%",
              maxWidth: 450,
              height: 300,
              borderRadius: 10,
            }}
          />
        </Box>
        <Box sx={{ maxWidth: 450 }}>
          <Typography sx={{fontFamily:fonts.poppins, fontWeight:600, fontSize:30, color:colors.primary_dark }}>
            Straight from the Farm
          </Typography>
          <Typography
            sx={{ fontSize: 15, mt: 1, fontFamily:fonts.poppins }}
          >
            Get fresh produce delivered to your doorstep straight from the farm.
            We're an integrated organization dealing in fresh agri produce that
            brings you the highest quality food at a fair price.
          </Typography>
        </Box>
      </Box>

      {/* Why Krushi Setu Section */}
      <Typography textAlign='center'  sx={{ fontWeight: 600, mt: 6, fontFamily:fonts.poppins, fontSize:40, color:colors.primary_dark }}>
        Why Krushi Setu?
      </Typography>

      <Grid container sx={{ mt: 5, justifyContent: "center", gap:10 }}>
        {[
          { img: "block.jpg", text: "We directly connect you to verified Farmers to save brokerage" },
          {
            img: "list.jpg",
            text: "Trace your orders to their farm",
          },
          {
            img: "field.jpg",
            text: "Largest assortment of fruits and vegetables",
          },
          {
            img: "agreement.jpg",
            text: "Soil testing to ensure good soil health",
          },
        ].map((item, index) => (
          <Grid item key={index}>
            <Card
              variant="outlined"
              sx={{
                width: 200,
                height: 200,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                borderTopRightRadius: 50,
                borderBottomLeftRadius: 50,
                boxShadow: "2px 2px 5px green",
              }}
            >
              <CardContent sx={{ textAlign: "center" }}>
                <img
                  src={item.img}
                  alt="icon"
                  style={{ height: 60, width: 60, marginBottom: 10 }}
                />
                <Typography sx={{fontSize:fonts.poppins, fontWeight:600, color:colors.primary_dark, fontSize:size.formLabel}}>
                  {item.text}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Largest Assortment Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          mt: 10,
        }}
      >
        <Box sx={{ maxWidth: 450 }}>
          <Typography sx={{fontFamily:fonts.poppins, fontWeight:600, fontSize:30, color:colors.primary_dark}}>
            Largest Assortment
          </Typography>
          <Typography
            sx={{ fontSize: 15, mt: 1,fontFamily:fonts.poppins }}
          >
            KrushiSetu has the largest assortment of fruits and vegetables
            online, along with various kitchen essentials like village staples,
            atta, flowers, cold-pressed oils, Mom's Kitchen snacks, ready-to-eat
            salads, pan-mixes, and more.
          </Typography>
        </Box>
        <Box>
          <img
            src="AU2.jpg"
            alt="Fruits"
            style={{
              width: "100%",
              maxWidth: 450,
              height: 300,
              borderRadius: 10,
            }}
          />
        </Box>
      </Box>

      {/* Highest Quality Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          mt: 6,
        }}
      >
        <Box>
          <img
            src="AU2.jpg"
            alt="Farm"
            style={{
              width: "100%",
              maxWidth: 450,
              height: 300,
              borderRadius: 10,
            }}
          />
        </Box>
        <Box sx={{ maxWidth: 450 }}>
          <Typography sx={{fontFamily:fonts.poppins, fontSize: 30,fontWeight:600,color:colors.primary_dark}}>
            Highest Quality
          </Typography>
          <Typography
            sx={{ fontSize: 15, mt: 1, fontFamily:fonts.poppins }}
          >
            Stay assured of the highest quality on your orders. We combine soil
            testing, traditional farming methods, and modern technology to bring
            out the highest nutrition in our produce, which then undergoes
            quality checks before reaching your doorstep.
          </Typography>
        </Box>
      </Box>

      {/* Traceability Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          mt: 6,
        }}
      >
        <Box sx={{ maxWidth: 450 }}>
          <Typography sx={{fontFamily:fonts.poppins, fontSize:30, fontWeight:600, color:colors.primary_dark}}>
            Traceability
          </Typography>
          <Typography
            variant="body1"
            sx={{ fontSize: 15, fontFamily:fonts.poppins, mt: 1 }}
          >
            Get familiar with the ones who grow your food with love and care.
            With the traceability feature, you'll know which farm your produce
            has arrived from.
          </Typography>
        </Box>
        <Box>
          <img
            src="AU2.jpg"
            alt="Tracker"
            style={{
              width: "100%",
              maxWidth: 450,
              height: 300,
              borderRadius: 10,
            }}
          />
        </Box>
      </Box>

      <Typography
        color="#01AA4F"
        align="center"
        sx={{ mt: 5, fontSize: 18, fontWeight: 500 }}
      >
        Eat right, straight from the farm, and upgrade your wellness journey by
        choosing quality, convenience, and freshness always!
      </Typography>

      {/* Footer Section */}
      <Box
        sx={{ display: "flex", justifyContent: "center", gap: 8, mt: 6, mb: 6 }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "#01AA4F",
            }}
          >
            <img
              src="pomegranate.png"
              alt="Logo"
              style={{ width: 80, height: 80 }}
            />
            <Typography variant="h4">KrushiSetu</Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            {[
              "facebook.jpg",
              "instagram.jpg",
              "linkedin.jpg",
              "twitter.jpg",
            ].map((icon, index) => (
              <img
                key={index}
                src={icon}
                alt="Social"
                style={{ width: 40, height: 40 }}
              />
            ))}
          </Box>
        </Box>

        <Box>
          <Typography variant="h6">Menu</Typography>
          {["Home", "About Us", "Contact Us", "Why Krushi Setu"].map(
            (item, index) => (
              <Typography key={index}>{item}</Typography>
            )
          )}
        </Box>

        <Box>
          <Typography variant="h6">Contacts</Typography>
          <Typography>krushisetu@gmail.com</Typography>
          <Typography>1800 267 0998</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default About;
