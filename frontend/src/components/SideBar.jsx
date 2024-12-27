import { Drawer } from "@mui/material";
import SideBarContent from "./SideBarContent";
import { AppProvider } from '@toolpad/core/AppProvider';


const SideBar = ({toggleDrawer, openDrawer}) => {
  return (
    <AppProvider>
        <Drawer
        anchor='left'
        open={openDrawer}
        onClose={toggleDrawer}
        hideBackdrop={true}
        ModalProps={{
            keepMounted: true
        }}
        variant="persistent"
        sx={{
            '& .MuiDrawer-paper': {
                marginTop: '68px',
                width: 200,
                background: '#F5F7F9',
                borderRight: 'none',
                height: 'calc(100vh - 69px)'
            }
        }}
            
    >
        <SideBarContent />

    </Drawer>
    </AppProvider>
    
  )
}

export default SideBar;
