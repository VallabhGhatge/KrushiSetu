import {  Box, List, ListItem, styled } from "@mui/material";
import { SIDEBAR_DATA } from "../config/sidebar.config"; 

const Container = styled(Box)({
    padding: 8,
    '& > ul': {
        padding: '10px 0 0 5px',
        fontSize: 15,
        fontWeight: 1000,
        fontfamily: "Open Sans",
        cursor: 'pointer'
    },
    '& > ul > li > svg': {
        marginRight: 15,
        fontWeight: 'none',
        width: '20px',
        height: '20px'
    }
})


const SideBarContent = () => {
  return (
    <Container>
        <List>
            {
                SIDEBAR_DATA.map(data => (
                    <ListItem>
                        <data.icon />{data.title}
                    </ListItem>
                ))
            }
        </List>
    </Container>
  )
}

export default SideBarContent;
