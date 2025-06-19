import { Dashboard, CardMembership, AccountCircle, Favorite, Settings, Info, SupportAgent, ListAlt, WorkspacePremium } from "@mui/icons-material";
import { Typography } from "@mui/material";



export const SIDEBAR_DATA = [
    {
        name: 'dashboard',
        title: <Typography>Dashboard</Typography>,
        icon: Dashboard
    },
    {
        name: 'list your property',
        title: <Typography>List Property</Typography>,
        icon: ListAlt
    },
    {
        name: 'plans & pricing',
        title: <Typography>Plans & Pricing</Typography>,
        icon: CardMembership
    },
    {
        name: 'profil',
        title: <Typography>Profile</Typography>,
        icon: AccountCircle
    },
    {
        name: 'wishlist',
        title: <Typography>Wishlist</Typography>,
        icon: Favorite
    },
    {
        name: 'settings',
        title: <Typography>Settings</Typography>,
        icon: Settings
    },
    {
        name: 'about',
        title: <Typography>About</Typography>,
        icon: Info
    },
    {
        name: 'support',
        title: <Typography>Support</Typography>,
        icon: SupportAgent
    },
    {
        name: 'premiun',
        title: <Typography>Premium</Typography>,
        icon: WorkspacePremium
    },
];

