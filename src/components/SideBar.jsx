import { Drawer } from "@mui/material";
import SideBarContent from "./SideBarContent";


const SideBar = ({openDrawer}) => {
  return (
    <Drawer
        anchor='left'
        open={openDrawer}
        hideBackdrop={true}
        ModalProps={{
            keepMounted: true
        }}
        variant="persistent"
        sx={{
            '& .MuiDrawer-paper': {
                marginTop: '69px',
                width: 200,
                background: '#9afd82',
                borderRight: 'none',
                height: 'calc(100vh - 69px)'
            }
        }}
    >
        <SideBarContent />
    </Drawer>
  )
}

export default SideBar;
