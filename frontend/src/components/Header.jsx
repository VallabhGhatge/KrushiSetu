import { AppBar, Toolbar, styled, InputBase, Box, Button } from "@mui/material"
import { Menu as MenuIcon, Search, FavoriteBorder, AccountCircle } from "@mui/icons-material"
import { KrushiSetu } from "../constants/constant"

const StyledAppBar = styled(AppBar)({
    background: '#F5F7F9',
    boxShadow: 'none',
})

const SearchWrapper = styled(Box)({
    background: '#fff9ff',
    marginLeft: 100,
    borderRadius: 8,
    minWidth: 690,
    maxWidth: 720,
    height: 48,
    display: 'flex',
    alignItems: 'center',
    padding: '0 20px',
    '& > div': {
        width: '100%',
        padding: '0 10px'
    }
});
 
const OptionsWrapper = styled(Box)({
    width: '100%',
    display: 'flex',
    justifyContent: 'end',
    alignItems: 'center',
    '& > svg': {
        marginLeft: 20,
        width: '30px',
        height: '30px',
        color: '#000000'
    }
})

const StyledButton = styled(Button)({
    background: '#01AA4F'
})

const Header = ({toggleDrawer}) => {
  return (
    <StyledAppBar >
        <Toolbar>
            <MenuIcon color="action" onClick={toggleDrawer} />
            <img src={KrushiSetu} alt="logo" style={{width: 110, marginLeft: 15}}/>
            <SearchWrapper>
                <Search color="action" />
                <InputBase placeholder="Search Property" />
            </SearchWrapper>

            <OptionsWrapper>
                <StyledButton  variant="contained">Upgrade</StyledButton>
                <FavoriteBorder />
                <AccountCircle />
            </OptionsWrapper>
        
        </Toolbar>
    </StyledAppBar>
  )
}

export default Header;
