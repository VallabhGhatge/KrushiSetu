import React from "react";

const testresponse = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "flex-start",
        }}
      >
        <TextField
          // label={t("search")}
          variant="outlined"
          size="small"
          color="success" // Using the MUI 'success' color variant, or you can manually set it to #01AA4F
          value={keyword}
          onClick={() => {
            onSearchInputClick();
          }}
          autoFocus={isAutoFocusSearchOn}
          onChange={(e) => {
            onSearchInputClick();
            setKeyword(e.target.value);
          }}
          inputRef={inputRef}
          placeholder={t("searchHere")} // Placeholder text for the search bar
          slotProps={{
            input: {
              endAdornment: (
                <IconButton type="button" aria-label="search" size="small">
                  <SearchIcon sx={{ color: colors.primary_dark }} />{" "}
                  {/* Color of the search icon */}
                </IconButton>
              ),
              sx: {
                pr: 0.5,
                width: "700px",
                borderRadius: 2, // Adding a rounded border radius
                transition: "all 0.3s ease-in-out", // Smooth transition effect on focus
                "&:focus": {
                  borderColor: colors.primary_dark, // Focus border color
                  boxShadow: "0 0 0 2px rgba(1, 170, 79, 0.3)", // Adding subtle glow on focus
                },
              },
            },
          }}
          sx={{
            display: { xs: "none", md: "inline-block" },
            mr: 1,
            borderRadius: "30px", // Applying same border radius to the textfield container
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: colors.primary_dark, // Border color when not focused
              },
              "&:hover fieldset": {
                borderColor: colors.primary_dark, // Hover effect
              },
            },
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Divider orientation="vertical" flexItem />
        <Box>
          <Tooltip title="Language Selector">
            <GTranslate
              onClick={handleOpenLanguage}
              style={{ color: colors.primary_dark, cursor: "pointer" }}
            />
          </Tooltip>

          {/* Dropdown Menu */}
          <Menu
            anchorEl={anchorEl} // Anchor to the GTranslate icon
            open={Boolean(anchorEl)} // Open when anchorEl is set
            onClose={handleCloseLanguage} // Close when clicking outside
            PaperProps={{
              sx: {
                width: "200px", // Set a fixed width for the dropdown
                maxHeight: "400px", // Limit height to prevent overflow
                overflow: "auto", // Enable scrolling if content overflows
                borderRadius: 2, // Rounded corners
                boxShadow: "0px 4px 40px rgba(0, 0, 0, 0.1)", // Add a subtle shadow
                border: "1px solid rgb(223, 222, 222)", // Smooth border color
              },
            }}
            anchorOrigin={{
              vertical: "bottom", // Position below the icon
              horizontal: "right", // Align with the right edge of the icon
            }}
            transformOrigin={{
              vertical: "top", // Align the top of the dropdown with the bottom of the icon
              horizontal: "left", // Align with the right edge of the icon
            }}
          >
            <DialogContent>
              <LanguageSelector />
            </DialogContent>
          </Menu>
        </Box>
        {userData?.role == "Buyer" && (
          <>
            <Divider orientation="vertical" flexItem />
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Tooltip title="Wishlist">
                <Badge
                  badgeContent={userDataMongoDb?.wishlist?.length}
                  sx={{
                    "& .MuiBadge-badge": {
                      fontSize: "10px", // Adjust font size
                      height: "16px", // Reduce height
                      minWidth: "16px", // Reduce width
                      padding: "0 4px", // Adjust padding for a better fit
                      background: "#C91A1A",
                      color: "white",
                    },
                  }}
                >
                  <FavoriteIcon
                    sx={{ color: colors.primary_dark, cursor: "pointer" }}
                    onClick={() => {
                      onWishlistClick();
                    }}
                  />
                </Badge>
              </Tooltip>
            </Box>
          </>
        )}
        <Divider orientation="vertical" flexItem />

        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Tooltip title={isMobile ? "Upgrade Plans" : "Plans"}>
            <Button
              onClick={onUpgradePlansClick}
              variant="contained"
              sx={{
                backgroundImage: colors.button,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: fonts.poppins,
                borderRadius: 2,
                padding: isMobile ? "6px" : "6px 12px",
                fontSize: isMobile ? 0 : size.text, // Hide text by setting font size to 0
                textTransform: "none",
                minWidth: "unset",
              }}
            >
              {isMobile ? (
                <img src="crown.png" alt="Upgrade" height="20px" width="20px" />
              ) : (
                <>
                  {t("upgrade")}
                  <img src="crown.png" alt="" height="20px" width="20px" />
                </>
              )}
            </Button>
          </Tooltip>

          {!isMobile && (
            <Divider orientation="vertical" flexItem sx={{ ml: 1 }} />
          )}
        </Box>
        <Box>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.formLabel,
              cursor: "pointer",
            }}
            onClick={handleOpen}
          >
            {t("login")}
          </Typography>

           <Dialog
                        open={open}
                        onClose={handleClose}
                        fullWidth
                        maxWidth={false}
                        PaperProps={{
                          sx: {
                            width: { xs: "90%", sm: "70%", md: "50%" }, // Responsive width
                            maxWidth: "600px", // Limits width on larger screens
                            height: "auto", // Auto height adjustment
                            maxHeight: "90vh", // Prevent overflow on tall screens
                            margin: "auto",
                            overflow: "auto", // Enables scroll if content overflows
                            borderRadius: 5,
                            position: "relative", // Needed for absolute positioning of the close button
                          },
                        }}
                      >
                        {/* Close Icon Button */}
                        <IconButton
                          aria-label="close"
                          onClick={handleClose} // Close the dialog on click
                          sx={{
                            position: "absolute", // Position the button absolutely
                            right: 10, // Distance from the right edge
                            top: 10, // Distance from the top edge
                            zIndex: 1, // Ensure it's above other content
                            color: "gray", // Customize the icon color
                            "&:hover": {
                              backgroundColor: "rgba(0, 0, 0, 0.04)", // Hover effect
                            },
                          }}
                        >
                          <Close />
                        </IconButton>
          
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            marginTop: isMobile ? 3 : 5,
                            textAlign: "center",
                            padding: isMobile ? "10px" : "20px",
                          }}
                        >
                          <img
                          src={`${KrushiSetu}`}
                            alt="logo"
                            style={{
                              width: isMobile ? 150 : 250, // Adjust size for mobile
                            }}
                          />
                          <Typography
                            sx={{
                              fontFamily: fonts.poppins,
                              fontWeight: 600,
                              fontSize: isMobile ? 24 : 30, // Smaller font size on mobile
                              color: colors.primary_dark,
                              marginTop: isMobile ? 1 : 2,
                            }}
                          >
                            {t("t&cWelcome")}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: fonts.poppins,
                              fontSize: isMobile ? 14 : size.subtitle, // Smaller font size on mobile
                              marginTop: isMobile ? 0.5 : 1,
                            }}
                          >
                            {t("home-title")}
                          </Typography>
                        </Box>
          
                        <DialogContent sx={{ overflowY: "auto", maxHeight: "70vh" }}>
                          <SignUp /> {/* Render Signup inside popup */}
                        </DialogContent>
                      </Dialog>
        </Box>
      </Box>
    </Box>
  );
};

export default testresponse;
