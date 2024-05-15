import React, { useEffect, useState, useMemo } from "react";
import { styled, useTheme } from "@mui/styles";
import {
  Autocomplete,
  Checkbox,
  Grid,
  Typography,
  TextField,
  Stack,
  useMediaQuery,
} from "@mui/material";

import CustomButton from "../CustomButton";

// import "./style.scss";
// import "./border.scss";

// export const CustomTextField = styled(TextField)({
//   "& .MuiFilledInput-root": {
//     borderRadius: "10px",
//     background: "white",
//   },
//   "& .MuiFilledInput-underline:before": {
//     borderBottom: "none !important",
//   },
//   "& .MuiFilledInput-underline:after": {
//     borderBottom: "none !important",
//   },
// });

const FiltersContainer = () => {
  const [bootcamp, setBootcamp] = useState();
  const [portalData, setPortalData] = useState();
  const [projectTypes, setProjectTypes] = useState();
  const [languages, setLanguages] = useState();
  const [dataVisualizationTools, setDataVisualization] = useState();
  const [databaseTechnologies, setDatabaseTech] = useState();
  const [favoritesOnly, setFavoritesOnly] = useState();
  const [cloudPlatforms, setCloudPlatforms] = useState();
  const fsd_filters = [];
  const bootcamps_project_types = [];
  const bootcamps_languages = [];

  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down("md"));
  const isSM = useMediaQuery(theme.breakpoints.down("sm"));

  const bootcampColor = useMemo(() => {
    const { palette } = theme;
    switch (bootcamp) {
      case "FSW":
        return palette.primary.main;
      case "FSD":
        return palette.fsd.main;
      case "UIX":
        return palette.uix.main;
      default:
        return palette.primary.main;
    }
  }, [bootcamp]);

  return (
    <div
      className={`hiring-portal-filters-container ${bootcamp?.toLowerCase()}-container`}
      style={{ width: "100%" }}
    >
      <div className="filters-content">
        <Stack
          flexDirection="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack flexDirection="row">
            <Typography
              sx={{ transition: ".4s ease-out" }}
              variant="h1"
              fontWeight={900}
              fontSize={isSmall ? (isSM ? 12 : 16) : 24}
              color={bootcampColor}
            >
              &gt;
            </Typography>
            <Typography
              sx={{ transition: ".4s ease-out" }}
              ml={2}
              variant="h1"
              fontWeight={900}
              fontSize={isSmall ? (isSM ? 12 : 16) : 24}
              color={bootcampColor}
            >
              {portalData ? portalData[bootcamp]?.title : "bootcamp"}
            </Typography>
            <Typography
              ml={isSmall ? 1 : 2}
              variant="h1"
              fontWeight={900}
              fontSize={isSmall ? (isSM ? 12 : 16) : 24}
              color="white"
            >
              Hiring Portal
            </Typography>
          </Stack>
          <Stack flexDirection="row" alignItems="center" gap={1}>
            <div className="se-dot se-dot-white" />
            <div className="se-dot se-dot-grey" />
            <div className={`se-dot se-dot-${bootcamp?.toLowerCase()}`} />
          </Stack>
        </Stack>
        <Typography
          mb={bootcamp === "UIX" ? 2 : 5}
          mt={2}
          variant="h5"
          fontWeight={800}
          fontSize={isSmall ? (isSM ? 10 : 13) : 18}
          color="#888888"
        >
          <span style={{ marginRight: "7px" }}>//</span>{" "}
          {portalData ? portalData[bootcamp]?.below_title : "bootcamp"}
        </Typography>
        {/* {bootcamp !== "UIX" && ( */}
        <div className="filters-wrapper">
          <Stack
            my={2}
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography
              fontWeight={800}
              textTransform="uppercase"
              fontSize={isSM ? 11 : 17}
              variant="h6"
              color="#A5A6A9"
            >
              Filter By
            </Typography>
            {/* {bootcamp !== "UIX" && ( */}
            <Typography
              // onClick={() => reset()}
              fontWeight={800}
              fontSize={isSM ? 11 : 14}
              variant="h6"
              color="#A5A6A9"
              sx={{ cursor: "pointer" }}
            >
              reset all
            </Typography>
            {/* )} */}
          </Stack>
          <div
            className={`filter-by-container ${
              bootcamp === "UIX" ? "column" : ""
            }`}
          >
            {/* {bootcamp !== "UIX" && ( */}
            <>
              <div
                style={{
                  width: !isSmall ? "50%" : "100%",
                  flexBasis: !isSmall ? "50%" : "100%",
                }}
              >
                <Autocomplete
                  multiple
                  size="small"
                  value={projectTypes}
                  onChange={(e, newValue) => {
                    setProjectTypes(newValue);
                  }}
                  options={bootcamps_project_types[bootcamp]}
                  filterSelectedOptions
                  sx={{
                    fontSize: isSM ? 11 : 16,
                    zIndex: "10000000000",
                  }}
                  renderInput={(params) => (
                    // <CustomTextField
                    //   {...params}
                    //   id={"languages"}
                    //   variant={"filled"}
                    //   label="Project Type"
                    // />
                    <></>
                  )}
                />
              </div>
              {bootcamp !== "UIX" && (
                <div
                  style={{
                    width: !isSmall ? "50%" : "100%",
                    flexBasis: !isSmall ? "50%" : "100%",
                    padding: !isSmall ? "0 0 0 10px" : "5px 0",
                    marginTop: !isSmall ? 0 : 20,
                  }}
                >
                  <Autocomplete
                    multiple
                    size="small"
                    value={languages}
                    onChange={(e, newValue) => {
                      setLanguages(newValue);
                    }}
                    options={bootcamps_languages[bootcamp]}
                    filterSelectedOptions
                    sx={{
                      fontSize: isSM ? 11 : 16,
                      zIndex: "10000000000",
                    }}
                    renderInput={(params) => (
                      // <CustomTextField
                      //   {...params}
                      //   id={"languages"}
                      //   variant={"filled"}
                      //   label="Technologies Used"
                      // />
                      <></>
                    )}
                  />
                </div>
              )}
            </>
            {/* )} */}
            {bootcamp === "FSD" && (
              <>
                <div
                  style={{
                    width: !isSmall ? "33%" : "100%",
                    flexBasis: !isSmall ? "33%" : "100%",
                    marginTop: "20px",
                  }}
                >
                  <Autocomplete
                    multiple
                    size="small"
                    value={cloudPlatforms}
                    onChange={(e, newValue) => {
                      setCloudPlatforms(newValue);
                    }}
                    options={fsd_filters["Cloud Platforms"]}
                    filterSelectedOptions
                    sx={{
                      fontSize: isSM ? 11 : 16,
                      zIndex: "10000000000",
                    }}
                    renderInput={(params) => (
                      // <CustomTextField
                      //   {...params}
                      //   id={"Cloud_Platforms"}
                      //   variant={"filled"}
                      //   label="Cloud Platforms"
                      // />
                      <></>
                    )}
                  />
                </div>
                <div
                  style={{
                    width: !isSmall ? "33%" : "100%",
                    flexBasis: !isSmall ? "33%" : "100%",
                    marginTop: "20px",
                    padding: !isSmall ? "0 0 0 10px" : "5px 0",
                  }}
                >
                  <Autocomplete
                    multiple
                    size="small"
                    value={dataVisualizationTools}
                    onChange={(e, newValue) => {
                      setDataVisualization(newValue);
                    }}
                    options={fsd_filters["Data Visualization"]}
                    filterSelectedOptions
                    sx={{
                      fontSize: isSM ? 11 : 16,
                      zIndex: "10000000000",
                    }}
                    renderInput={(params) => (
                      // <CustomTextField
                      //   {...params}
                      //   id={"Data_Visualization "}
                      //   variant={"filled"}
                      //   label="Data Visualization"
                      // />
                      <></>
                    )}
                  />
                </div>
                <div
                  style={{
                    width: !isSmall ? "33%" : "100%",
                    flex: 1,
                    marginTop: "20px",
                    padding: !isSmall ? "0 0 0 10px" : "5px 0",
                  }}
                >
                  <Autocomplete
                    multiple
                    size="small"
                    value={databaseTechnologies}
                    onChange={(e, newValue) => {
                      setDatabaseTech(newValue);
                    }}
                    options={fsd_filters["Database Technologies"]}
                    getOptionLabel={(option) => option.name}
                    groupBy={(option) => option.category}
                    filterSelectedOptions
                    sx={{
                      fontSize: isSM ? 11 : 16,
                      zIndex: "10000000000",
                    }}
                    renderInput={(params) => (
                      // <CustomTextField
                      //   {...params}
                      //   id={"Database_Technologies"}
                      //   variant={"filled"}
                      //   label="Database Technologies"
                      // />
                      <></>
                    )}
                  />
                </div>
              </>
            )}
            <div
              style={{
                width: !isSmall ? "50%" : "100%",
                flexBasis: !isSmall ? "50%" : "100%",
                padding: "5px 0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  marginTop: "10px",
                  alignItems: "center",
                }}
              >
                <Checkbox
                  sx={{ color: "white" }}
                  color="secondary"
                  size="small"
                  checked={favoritesOnly}
                  onChange={(event) => setFavoritesOnly(event.target.checked)}
                  inputProps={{ "aria-label": "controlled" }}
                />
                <Typography
                  my={1}
                  mr={isSM ? 1 : 2}
                  variant={"h5"}
                  fontSize={isSM ? 11 : 16}
                >
                  Only Favorites
                </Typography>
              </div>
            </div>
          </div>
          <Stack mt={2} mb={1} flexDirection="row" justifyContent="center">
            <CustomButton
              className={`${bootcamp?.toLowerCase()}-button`}
              sx={{
                height: isSM ? "35px" : "40px",
                color: "black",
                minWidth: isSM ? "150px" : "220px",
                fontSize: isSM ? "12px" : "16px",
              }}
              // onClick={() => {
              //   setFilters({
              //     // languages,
              //     // projectTypes,
              //     // favorite: favoritesOnly,
              //     bootcamp,
              //     databaseTechnologies: databaseTechnologies?.map(
              //       (item) => item.name
              //     ),
              //     cloudPlatforms,
              //     dataVisualizationTools,
              //   });
              //   searchLog({
              //     user,
              //     languages,
              //     // projectTypes,
              //     favorite: favoritesOnly,
              //     bootcamp,
              //     databaseTechnologies: databaseTechnologies?.map(
              //       (item) => item.name
              //     ),
              //     cloudPlatforms,
              //     dataVisualizationTools,
              //   });
              //   refetch();
              // }}
            >
              Show Results
            </CustomButton>
          </Stack>
        </div>
        {/* )} */}
        <Grid item xs={12} my={1} mt={4}>
          <Typography
            sx={{ fontWeight: "400" }}
            variant={"h6"}
            fontSize={isSmall ? (isSM ? 10 : 13) : 15}
          >
            Can't find what you're looking for? Some students might have
            in-depth knowledge in specific technologies and didn't use them in
            the final project. Please reach out to{" "}
            <a href="mailto: hire@sefactory.io" style={{ color: `unset` }}>
              hire@sefactory.io
            </a>
            .
          </Typography>
        </Grid>
      </div>
    </div>
    // <div
    //   onClick={() => {
    //     setOpenOverlay(-1);
    //     setTransform({ x: 0, y: 0 });
    //   }}
    //   className={`card-overlay ${openOverlay !== -1 && "open"}`}
    // />
  );
};

export default FiltersContainer;
