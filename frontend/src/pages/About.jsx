import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

const card = (
  <React.Fragment>
    
  </React.Fragment>
);



const About = () => {
  return (
    <>

      <h1 style={{ fontSize:40, display:'flex', justifyContent:'center', alignItems:'center'}}>About Us</h1>
      <div style={{display:'flex', justifyContent:'center', alignItems:'center'}}>
          <img src="fruitfarm.jpg" alt="image" style={{margin: 40, width:900, height: 400, borderRadius: 10} }/>
      </div>

      <div style={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', gap:'60px', margin:50}}>
          <img src="farmer.jpg" alt="image" style={{marginLeft: 50, width:450, height:300, borderRadius:10}} />
          <h1>Straight from the Farm <p style={{fontSize:15, fontWeight:'100'}}>Get fresh produce delivered to your doorstep straight from the Farm. We're an integrated organization dealing in fresh agri produce that brings you the highest quality food at a fair-price.</p></h1>
      </div>

      <div style={{display:'flex', justifyContent:'center', alignItems:'center', marginTop:30, fontSize:20, fontWeight:500}}>
        <h1>Why Krushi Setu?</h1>
      </div>

  <Box style={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center'}}>
    <Box sx={{ minWidth: 275 }}>
            <Card variant="outlined" style={{display:'flex', justifyContent:'center', alignItems:'center', marginLeft:50, marginBottom:50, width:200, height:200, borderTopRightRadius:50, borderBottomLeftRadius:50, boxShadow:'2px 2px 2px green'}}>
              {card}
              <CardContent >
                <img src="plant.png" alt="logo" style={{height:60, width:60, marginLeft:50}}/>
                  <Typography variant="body2" fontSize={15} fontFamily={'sans-serif'} fontWeight={600} color='#01AA4F' >
                        Straight from the Farm
                  </Typography>
              </CardContent>
             </Card>
        </Box>

        <Box sx={{ minWidth: 275 }}>
            <Card variant="outlined" style={{display:'flex', justifyContent:'center', alignItems:'center', marginLeft:50, marginBottom:50, width:200, height:200, borderTopRightRadius:50, borderBottomLeftRadius:50 ,boxShadow:'2px 2px 2px green'}}>
              {card} 
              <CardContent style={{}} >
              <img src="delivery-truck.png" alt="logo" style={{height:60, width:60, marginLeft:50}}/>
                  <Typography variant="body2" fontSize={15} fontFamily={'sans-serif'} fontWeight={600} color='#01AA4F'>
                  Trace your orders to their farm
                  </Typography>
              </CardContent>
            </Card>
        </Box>
        <Box sx={{ minWidth: 275 }}>
            <Card variant="outlined" style={{display:'flex', justifyContent:'center', alignItems:'center', marginLeft:50, marginBottom:50, width:200, height:200, borderTopRightRadius:50, borderBottomLeftRadius:50, boxShadow:'2px 2px 2px green'}}>
              {card} 
              <CardContent >
              <img src="documents.png" alt="logo" style={{height:60, width:60, marginLeft:50}}/>
                  <Typography variant="body2" fontSize={15} fontFamily={'sans-serif'} fontWeight={600} color='#01AA4F'>
                  Largest assortment of fruits and vegetables
                  </Typography>
              </CardContent>
            </Card>
        </Box>
        <Box sx={{ minWidth: 275 }}>
            <Card variant="outlined" style={{display:'flex', justifyContent:'center', alignItems:'center', marginLeft:50, marginBottom:50, width:200, height:200, borderTopRightRadius:50, borderBottomLeftRadius:50,boxShadow:'2px 2px 2px green'}}>
              {card}
              <CardContent >
              <img src="sprout.png" alt="logo" style={{height:60, width:60, marginLeft:50}}/>
                  <Typography variant="body2" fontSize={15} fontFamily={'sans-serif'} fontWeight={600} color='#01AA4F'>
                  Soil testing to ensure good soil health
                  </Typography>
              </CardContent>
             </Card>
        </Box>
  </Box>
  <Box sx={{ minWidth: 275 }} style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
            <Card variant="outlined" style={{display:'flex', justifyContent:'center', alignItems:'center', marginLeft:50, marginBottom:50, width:200, height:200, borderTopRightRadius:50, borderBottomLeftRadius:50,boxShadow:'2px 2px 2px green'}}>
              {card}
              <CardContent >
              <img src="quality.png" alt="logo" style={{height:60, width:60, marginLeft:50}}/>
                <img src="" alt="" />
                  <Typography variant="body2" fontSize={15} fontFamily={'sans-serif'} fontWeight={600} color='#01AA4F'>
                  Safe and hygienic with quality checks
                  </Typography>
              </CardContent>
             </Card>
        </Box>

        <div style={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', gap:'50px', margin:50}}>
        <h1>Largest Assortment <p style={{fontSize:15, fontWeight:'100'}}>Kisankonnect has the largest assortment of fruits and vegetables you can find online. Along with various kitchen essentials like village staples, atta, flowers, cold pressed oils, Mom's Kitchen snacks, ready-to eat salads, pan-mixes and more. Available conveniently at a top, whenever you want.</p></h1>
          <img src="fruits.jpg" alt="image" style={{marginLeft: 50, width:450, height:300, borderRadius:10}} />
      </div>

      <div style={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', gap:'50px', margin:50}}>
      <img src="farmerfarm.jpg" alt="image" style={{marginLeft: 50, width:450, height:300, borderRadius:10}} />
        <h1>Highest Quality<p style={{fontSize:15, fontWeight:'100'}}>Stay assured of the highest quality on your orders. We combine soil testing, traditional farming methods, and modern technology to bring out the highest nutrition in our produce. Which then undergoes quality checks before reaching your doorstep.</p></h1>
      </div>

      <div style={{display:'flex', flexDirection:'row', justifyContent:'center', alignItems:'center', gap:'50px', margin:50}}>
        <h1>Traceability<p style={{fontSize:15, fontWeight:'100'}}>Get familiar with the ones who grow your food with love and care. With the traceability feature, you'll know which farm your produce has arrived from.</p></h1>
          <img src="tracker.jpg" alt="image" style={{marginLeft: 50, width:450, height:300, borderRadius:10}} />
      </div>

      <h4 style={{color:'#01AA4F',display:'flex', justifyContent:'center', alignItems:'center'}}>Eat right, straight from the farm and upgrade your wellness journey by choosing quality, convenience, and freshness always!</h4>
    
          {/* footer section */}

          <div style={{display:'flex', flexDirection:'row', justifyContent:'center', gap:80, margin:50 }} >
            <div>
              <div style={{display:'flex', flexDirection:'row', gap:10, color:'#01AA4F', marginLeft:50}}>
                <img src="pomegranate.png" alt="Logo" style={{width:80, height:80}}/>
                <h1>KrushiSetu</h1>
                
            </div>
            <div style={{display:'flex', marginLeft:100, gap:10}}>
                  <img src="facebook.png" alt="" style={{height:40, width:40}}/>
                  <img src="instagram.png" alt="" style={{height:40, width:40}} />
                  <img src="linkedin.png" alt="" style={{height:40, width:40}} />
                  <img src="twitter.png" alt="" style={{height:40, width:40}} />
                </div>
            
            </div>

            <div>
                <h3>Menu</h3>
                <p>Home</p>
                <p>About Us</p>
                <p>Contact Us</p>
                <p>Why Krushi Setu</p>
            </div>

            <div>
                <h3>Contacts</h3>
                <p>krushisetu@gmail.com</p>
                <p>1800 267 0998</p>
            </div>
          </div>
          <div style={{borderBottom:'2px solid black', marginBottom:50}}>

          </div>
    </>
  )
}

export default About
