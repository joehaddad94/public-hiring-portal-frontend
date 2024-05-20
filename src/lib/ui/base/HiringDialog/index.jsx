import React, { useState } from "react";
import { Box, Dialog, Grid, Typography } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import YouTube from "react-youtube";
import { SE_GREY } from "../../../styles/color";
import "./style.scss";

const HiringDialog = ({
  calendly,
  youtubeId,
  name,
  github,
  pdf,
  onCancel,
  images,
  projectURL,
  hiringStatus,
  bootcamp,
  behance,
  ...props
}) => {
  const [value, setValue] = useState("1");
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Dialog {...props} className={"card-modal-dialog"}>
      <div
        className={`card-modal-main card-modal-main-${bootcamp?.toLowerCase()}`}
      >
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <div style={{ display: "flex", placeContent: "space-between" }}>
              <Typography
                variant={"h4"}
                fontWeight={"bolder"}
                sx={{ fontSize: "30px" }}
              >
                {name}
              </Typography>
              <ClearIcon
                style={{ cursor: "pointer", margin: "auto 0" }}
                onClick={onCancel}
              />
            </div>
          </Grid>
          <Grid item xs={12}>
            <TabContext value={value}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <TabList
                  onChange={handleChange}
                  variant="fullWidth"
                  aria-label="lab API tabs example"
                  sx={{ color: "black" }}
                >
                  <Tab color="red" label="Student Profile" value="1" />
                </TabList>
              </Box>
            </TabContext>
          </Grid>
        </Grid>
      </div>
    </Dialog>
  );
};

export default HiringDialog;
