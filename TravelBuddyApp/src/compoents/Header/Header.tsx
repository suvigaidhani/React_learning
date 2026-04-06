import React from "react";
import { AppBar, Typography, Toolbar, Box, Button } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
// import "./header.scss"


const Header :  React.FC=()=>{
return(
    <>
        <AppBar position="static" sx={{backgroundColor:"#65a6e3ff"}}>
        <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1}}>
            <img src="/images/logo.jpeg" style={{height:"100px",width:"150px", borderRadius:"50px", marginTop:"4px"}}></img>
           </Typography>
           <Box sx={{display:"flex", gap:3}}>
            
          <Button
            component={NavLink}
            to="/"
            end
            sx={{
              color: "white",
              '&.active': {
                borderBottom: "2px solid white"
              }
            }}
          >
            Tourist Places
          </Button>
        <Button
            component={NavLink}
            to="/restaurants"
            end
            sx={{
              color: "white",
              '&.active': {
                borderBottom: "2px solid white"
              }
            }}
          >
            Restaurants
          </Button>
            <Button
            component={NavLink}
            to="/conatct"
            end
            sx={{
              color: "white",
              '&.active': {
                borderBottom: "2px solid white"
              }
            }}
          >
            Contact
          </Button>
            <Button
            component={NavLink}
            to="/about"
            end
            sx={{
              color: "white",
              '&.active': {
                borderBottom: "2px solid white"
              }
            }}
          >
           About Us
          </Button>
           </Box>
        </Toolbar>
        </AppBar>
    </>
)
}

export default Header;