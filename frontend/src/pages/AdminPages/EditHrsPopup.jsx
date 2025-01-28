import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import { useState } from "react";

const EditHrsPopup = ({ open, onClose, selectedSellerId, handleEditHrs }) => {
  const [hrs, setHrs] = useState("");

  const handleHrsChange = (event) => {
    setHrs(event.target.value);
  };

  const handleSubmit = () => {
    handleEditHrs(selectedSellerId, hrs);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Edit Hours</DialogTitle>
      <DialogContent>
        <TextField
          label="Hours"
          type="number"
          value={hrs}
          onChange={handleHrsChange}
          fullWidth
          margin="dense"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit}>Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditHrsPopup;
