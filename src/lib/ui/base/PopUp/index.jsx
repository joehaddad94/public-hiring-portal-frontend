import { Dialog, Grid, Typography } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";

const PopUp = ({ open, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose} className="card-modal-dialog">
      <div className="card-modal-main">
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <div style={{ display: "flex", placeContent: "space-between" }}>
              <Typography
                variant={"h4"}
                fontWeight={"bolder"}
                sx={{ fontSize: "30px" }}
              >
                Test
              </Typography>
              <ClearIcon
                style={{ cursor: "pointer", margin: "auto 0" }}
                onClick={onClose}
              />
            </div>
          </Grid>
        </Grid>
      </div>
    </Dialog>
  );
};

export default PopUp;
