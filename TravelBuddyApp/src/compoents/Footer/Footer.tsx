import React from "react";
import { Link, NavLink } from "react-router-dom";
import {Box, Toolbar, Typography} from "@mui/material"

const Footer : React.FC = ()=>{
     return(
        <Box sx={{ p: 2, textAlign: "center", mt: "auto", backgroundColor:"#969090ff" }}>
      <Typography variant="h5" sx={{color:"#3c3535ff"}}>
        © 2026 TravelBuddy
        <Toolbar>
            
        </Toolbar>
        </Typography>
    </Box>
     )

}

export default Footer;