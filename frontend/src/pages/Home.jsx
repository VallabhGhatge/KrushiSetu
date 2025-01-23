import React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { Box, IconButton, TextField, Typography } from "@mui/material";
import { Search } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { fontGrid } from "@mui/material/styles/cssUtils";
import { fonts, colors } from "../ColorFont/color";


const Home = () => {
  const [age, setAge] = React.useState("");

  const handleChange = (event) => {
    setAge(event.target.value);
  };

    const { t } = useTranslation();
  

  return (
    <>
      <Box sx={{display:'flex',flexDirection:'row', alignItems:'center', justifyContent:'center',marginTop:10}}>
        <FormControl sx={{  minWidth: 120 }} size="small">
          <InputLabel id="demo-select-small-label">City</InputLabel>
          <Select
            labelId="demo-select-small-label"
            id="demo-select-small"
            value={age}
            label="Age"
            onChange={handleChange}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={10}>Mumbai</MenuItem>
            <MenuItem value={20}>Pune</MenuItem>
            <MenuItem value={30}>Banglore</MenuItem>
          </Select>
        </FormControl>

        <TextField
          label={t("search")}
          variant="outlined"
          size="small"
          color="#01AA4F"
          slotProps={{
            input: {
              endAdornment: (
                <IconButton  type="button" aria-label="search" size="small">
                  <Search />
                </IconButton>
              ),
              sx: { pr: 0.5, width: "500px" },
            },
          }}
          sx={{
            display: { xs: "none", md: "inline-block",  },
            mr: 1,
          }}
        />
      </Box>

      <Box sx={{display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'center',marginTop:10}}>
        <Typography sx={{fontFamily:fonts.poppins, fontSize:30, color:colors.primary_dark, fontWeight:600}}>Why Use KrushiSetu</Typography>
      </Box>
    </>
  );
};

export default Home;
