import React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import {
  Avatar,
  Box,
  Button,
  Divider,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Search, StarBorder } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { fonts, colors, size } from "../ColorFont/color";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";




const Home = () => {
  const [age, setAge] = React.useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  const { t } = useTranslation();

    const images = ["pome.jpg", "pome1.jpg", "pome2.jpg"]; // Add your image URLs here
  
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
    };
  

  return (
    <Box sx={{ background: colors.background3 }}>

<Box sx={{ paddingTop: 5 }}>
  <Slider {...settings} autoplay={true} autoplaySpeed={2000}>
    {images.map((img, index) => (
      <div key={index}>
        <img src={img} alt={`slide-${index}`} style={{ width: "100%", height: "400px" }} />
      </div>
    ))}
  </Slider>
</Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 35,
            color: colors.primary_dark,
            fontWeight: 600,
          }}
        >
          Bridge between Farmers & Global market
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 10,
          marginBottom: 20,
        }}
      >
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel id="demo-select-small-label">Category</InputLabel>
          <Select
            labelId="demo-select-small-label"
            id="demo-select-small"
            value={age}
            label="Category"
            onChange={handleChange}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={10}>Apple Farm</MenuItem>
            <MenuItem value={20}>Pomegranate Farm</MenuItem>
            <MenuItem value={30}>Orange Farm</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label={t("search")}
          variant="outlined"
          color="#01AA4F"
          slotProps={{
            input: {
              endAdornment: (
                <IconButton type="button" aria-label="search" size="small">
                  <Search />
                </IconButton>
              ),
              sx: { pr: 0.5, width: "500px" },
            },
          }}
          sx={{
            display: { xs: "none", md: "inline-block" },
            mr: 1,
          }}
        />
      </Box>

      <Box sx={{ background: colors.primary_light, padding: 1 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              fontWeight: 600,
              color: colors.primary_dark,
            }}
          >
            Key Support Services for Businesses
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          margin: 5,
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              marginBottom: 2,
            }}
          >
            <img src="transport.png" alt="" style={{ width: 80, height: 80 }} />
          </Box>
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            Transport Services
          </Typography>
        </Box>

        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              marginBottom: 2,
            }}
          >
            <img src="pallet.png" alt="" style={{ width: 80, height: 80 }} />
          </Box>
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            Packaging and Storage
          </Typography>
        </Box>

        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              marginBottom: 2,
            }}
          >
            <img src="labourer.png" alt="" style={{ width: 80, height: 80 }} />
          </Box>
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            Skilled Labor Services
          </Typography>
        </Box>

        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              marginBottom: 2,
            }}
          >
            <img src="market.png" alt="" style={{ width: 80, height: 80 }} />
          </Box>
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            Market Insights
          </Typography>
        </Box>

        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              marginBottom: 2,
            }}
          >
            <img src="traning.png" alt="" style={{ width: 80, height: 80 }} />
          </Box>
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            Training & Education
          </Typography>
        </Box>

        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              marginBottom: 2,
            }}
          >
            <img
              src="harrow.png"
              alt=""
              style={{ width: 80, height: 80, color: "black" }}
            />
          </Box>
          <Typography
            sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
          >
            Equipment and Machinery
          </Typography>
        </Box>
      </Box>

      <Divider />

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 5,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 30,
            color: colors.primary_dark,
            fontWeight: 600,
          }}
        >
          Why Use KrushiSetu
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          margin: 7,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="block.jpg"
            alt=""
            style={{
              color: colors.primary_dark,
              height: 100,
              width: 100,
              marginBottom: 10,
            }}
          />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.subtitle,
              color: colors.primary_dark,
            }}
          >
            Avoid Brokers
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
            }}
          >
            We directly connect you to verified <br /> Farmers to save brokerage
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="list.jpg"
            alt=""
            style={{
              color: colors.primary_dark,
              height: 100,
              width: 100,
              marginBottom: 10,
            }}
          />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.subtitle,
              color: colors.primary_dark,
            }}
          >
            Free Listing
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
            }}
          >
            Easy & free crop listing <br /> process for Farmers
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="field.jpg"
            alt=""
            style={{
              color: colors.primary_dark,
              height: 100,
              width: 100,
              marginBottom: 10,
            }}
          />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.subtitle,
              color: colors.primary_dark,
            }}
          >
            Shortlist without Visit
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
            }}
          >
            Smart filters makes <br /> it easy
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="agreement.jpg"
            alt=""
            style={{
              color: colors.primary_dark,
              height: 100,
              width: 100,
              marginBottom: 10,
            }}
          />
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.subtitle,
              color: colors.primary_dark,
            }}
          >
            Trade Agreement
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
            }}
          >
            Assistance in creating trade <br /> agreement & paper work
          </Typography>
        </Box>
      </Box>
      <Divider />

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: 30,
            color: colors.primary_dark,
            fontWeight: 600,
            marginTop: 5,
          }}
        >
          We Make a Different
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          margin: 7,
        }}
      >
        <Box>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: 40,
              color: colors.primary_dark,
              fontWeight: 600,
            }}
          >
            ₹10 Lakh+
          </Typography>
          <Typography sx={{ fontFamily: fonts.poppins, fontSize: size.label }}>
            Brokerage saved monthly
          </Typography>
        </Box>

        <Box>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: 40,
              color: colors.primary_dark,
              fontWeight: 600,
            }}
          >
            100+
          </Typography>
          <Typography sx={{ fontFamily: fonts.poppins, fontSize: size.label }}>
            Customers Connected Monthly
          </Typography>
        </Box>

        <Box>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: 40,
              color: colors.primary_dark,
              fontWeight: 600,
            }}
          >
            50+
          </Typography>
          <Typography sx={{ fontFamily: fonts.poppins, fontSize: size.label }}>
            New Listings Monthly
          </Typography>
        </Box>
      </Box>

      <Box sx={{ background: colors.primary_light }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 5,
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: 30,
              color: colors.primary_dark,
            }}
          >
            Our Customers Loves us
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            padding: 10,
            gap: 6,
          }}
        >
          <Box>
            <Paper
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 3,
                borderRadius: 5,
                boxShadow: "0px 20px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  marginBottom: 1,
                }}
              >
                <StarBorder />
                <StarBorder />
                <StarBorder />
                <StarBorder />
                <StarBorder />
              </Box>

              <Avatar sx={{ width: 60, height: 60, marginBottom: 2 }} />
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.label,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Vallabh Ghatge
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  textAlign: "center",
                }}
              >
                "This is very good and responsive among all this type
                agricultural online shopping sites"
              </Typography>
            </Paper>
          </Box>

          <Box>
            <Paper
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 3,
                borderRadius: 5,
                boxShadow: "0px 20px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  marginBottom: 1,
                }}
              >
                <StarBorder />
                <StarBorder />
                <StarBorder />
                <StarBorder />
                <StarBorder />
              </Box>
              <Avatar sx={{ width: 60, height: 60, marginBottom: 2 }} />
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.label,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Vallabh Ghatge
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  textAlign: "center",
                }}
              >
                "This is very good and responsive among all this type
                agricultural online shopping sites"
              </Typography>
            </Paper>
          </Box>

          <Box>
            <Paper
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: 3,
                borderRadius: 5,
                boxShadow: "0px 20px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  marginBottom: 1,
                }}
              >
                <StarBorder />
                <StarBorder />
                <StarBorder />
                <StarBorder />
                <StarBorder />
              </Box>
              <Avatar sx={{ width: 60, height: 60, marginBottom: 2 }} />
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.label,
                  fontWeight: 600,
                  color: colors.primary_dark,
                  marginBottom: 1,
                }}
              >
                Vallabh Ghatge
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  textAlign: "center",
                }}
              >
                "This is very good and responsive among all this type
                agricultural online shopping sites"
              </Typography>
            </Paper>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          padding: 10,
          gap: 15,
        }}
      >
        <Box>
          <img src="iphone.jpg" alt="" style={{ width: 400, height: 400 }} />
        </Box>

        <Box>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.title,
              fontWeight: 600,
              color: colors.primary_dark,
              marginBottom: 5,
              paddingLeft: 3,
            }}
          >
            Find A New Plot On The Go
          </Typography>

          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.subtitle,
              paddingLeft: 3,
            }}
          >
            Download our app
          </Typography>

          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              paddingLeft: 3,
              marginBottom: 4,
            }}
          >
            Where convenience is at your fingertip
          </Typography>

          <Box>
            {/* <img src="appstore.jpg" alt="" style={{width:280, height:150}} /> */}
            <img
              src="googleplay.png"
              alt=""
              style={{ width: 200, height: 100, paddingLeft: 3 }}
            />
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          background: colors.primary_light,
          padding: 5,
          marginBottom: 4,
          gap: 30,
        }}
      >
        <Box>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: size.label,
              color: colors.primary_dark,
              fontWeight: 600,
            }}
          >
            Find Plots
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              marginBottom: 1,
            }}
          >
            Select from thousands of option
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              size="small"
              sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
            >
              Find Now
            </Button>
          </Box>
        </Box>
        <Divider orientation="vertical" flexItem />
        <Box>
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: fonts.poppins,
              fontSize: size.label,
              color: colors.primary_dark,
              fontWeight: 600,
            }}
          >
            List Your Plot
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              marginBottom: 1,
            }}
          >
            Get the best price for your land
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              size="small"
              sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
            >
              Free Posting
            </Button>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.label,
            color: colors.text,
          }}
        >
          About Us
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.label,
            color: colors.text,
          }}
        >
          Terms & Conditions
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.label,
            color: colors.text,
          }}
        >
          Privacy & Policy
        </Typography>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.label,
            color: colors.text,
          }}
        >
          FAQs
        </Typography>
      </Box>
      <Divider sx={{ margin: 5 }} />

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          marginBottom: 3,
        }}
      >
        <img
          src="facebook.jpg"
          alt="logo"
          style={{ width: 35, height: 35, borderRadius: 14 }}
        />
        <img
          src="instagram.jpg"
          alt="logo"
          style={{ width: 35, height: 35, borderRadius: 14 }}
        />
        <img
          src="linkedin.jpg"
          alt="logo"
          style={{ width: 35, height: 35, borderRadius: 14 }}
        />
        <img
          src="twitter.jpg"
          alt="logo"
          style={{ width: 35, height: 35, borderRadius: 14 }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 4,
        }}
      >
        <Typography
          sx={{ fontFamily: fonts.poppins, fontSize: size.formLabel }}
        >
          All Rights Reserved & &#xA9; 2025 KrushiSetu
        </Typography>
      </Box>
    </Box>
  );
};

export default Home;
