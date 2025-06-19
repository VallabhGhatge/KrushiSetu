import { Box, ButtonGroup, Button, useTheme, useMediaQuery } from '@mui/material';
import React from 'react';
import BuyersPlan from './BuyersPlan';
import SellerPlan from './SellerPlan';
import FreePlans from './FreePlans';
import { colors } from '../../ColorFont/color';

const ManagePlans = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [activeTab, setActiveTab] = React.useState(0);

  const handleTabChange = (index) => {
    setActiveTab(index);
  };

  const tabData = [
    { label: 'Buyers Plan', component: <BuyersPlan /> },
    { label: 'Sellers Plan', component: <SellerPlan /> },
    { label: 'Free Plans', component: <FreePlans /> }
  ];

  return (
    <Box sx={{ width: '100%' }}>
      {/* Custom Tab Navigation */}
      <Box sx={{ 
        display: 'flex',
        justifyContent: 'center',
        mb: 3,
        overflowX: 'auto',
        '&::-webkit-scrollbar': { display: 'none' }
      }}>
        <ButtonGroup
          variant="text"
          sx={{
            bgcolor: theme.palette.background.paper,
            '& .MuiButton-root': {
              minWidth: 120,
              px: 3,
              py: 1.5,
            color:colors.text,
            borderRadius:2,
              border: 'none',
              '&:not(:last-child)': {
                borderRight: `0px solid ${theme.palette.divider}`
              },
              '&.active': {
                bgcolor: colors.background_light,
                color: colors.primary_dark,
                fontWeight: 'medium'
              }
            }
          }}
        >
          {tabData.map((tab, index) => (
            <Button
              key={index}
              className={activeTab === index ? 'active' : ''}
              onClick={() => handleTabChange(index)}
              sx={{
                color: activeTab === index 
                  ? theme.palette.primary.main 
                  : theme.palette.text.secondary,
                '&:hover': {
                  bgcolor: theme.palette.action.hover
                }
              }}
            >
              {tab.label}
            </Button>
          ))}
        </ButtonGroup>
      </Box>

      {/* Tab Content */}
      <Box sx={{ p: isMobile ? 2 : 3 }}>
        {tabData[activeTab].component}
      </Box>
    </Box>
  );
};

export default ManagePlans;