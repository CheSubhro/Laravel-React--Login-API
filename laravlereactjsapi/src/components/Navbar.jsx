import React, { useState } from 'react'
import { AppBar, Box, Toolbar, Typography, Button, Menu, MenuItem } from '@mui/material'
import { NavLink, useNavigate } from 'react-router-dom'

import { getToken } from '../services/LocalStorageService'
import { removeToken } from '../services/LocalStorageService'

import axios from 'axios'

const Navbar = () => {

    const navigate = useNavigate();
    const token = getToken()

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = (e) => {

        e.preventDefault();

        const token = getToken()

        const config = {
            headers: { Authorization: `Bearer  ${token}` }
        };

        const bodyParameters = {
            key: "value"
        };

        axios.post(`http://127.0.0.1:8000/api/logout`, bodyParameters, config).then((response) => {

            if (response) {
                if (response.data.success === "success") {
                    removeToken('token')
                    navigate("/login");
                } if (response.data.status === "failed") {
                    console.error(error)
                }
            }

        }).catch((error) => {
            console.error(error);
        })
    }

    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static" color="primary">
                    <Toolbar>
                        <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
                            LaravelReactjsApi
                        </Typography>
                        <Button
                            component={NavLink}
                            to='/'
                            style={({ isActive }) => { return { backgroundColor: isActive ? '#6d1b7b' : '' } }}
                            sx={{ color: 'white', textTransform: 'none' }}
                        >
                            Home
                        </Button>
                        <Button
                            component={NavLink}
                            to='/contact'
                            style={({ isActive }) => { return { backgroundColor: isActive ? '#6d1b7b' : '' } }}
                            sx={{ color: 'white', textTransform: 'none' }}
                        >
                            Contact
                        </Button>
                        <Button
                            component={NavLink}
                            to='/signup'
                            style={({ isActive }) => { return { backgroundColor: isActive ? '#6d1b7b' : '' } }}
                            sx={{ color: 'white', textTransform: 'none' }}
                        >
                            Signup
                        </Button>
                        {
                            !token ?
                        <Button
                            component={NavLink}
                            to='/login'
                            style={({ isActive }) => { return { backgroundColor: isActive ? '#6d1b7b' : '' } }}
                            sx={{ color: 'white', textTransform: 'none' }}
                        >
                            Login
                        </Button> :



                        <Button
                            id="demo-positioned-button"
                            aria-controls={open ? 'demo-positioned-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClick}
                            sx={{ color: 'white', textTransform: 'none' }}
                        >
                            Dashboard
                        </Button>
}
                        <Menu
                            id="demo-positioned-menu"
                            aria-labelledby="demo-positioned-button"
                            anchorEl={anchorEl}
                            open={open}
                            onClose={handleClose}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'left',
                            }}
                        >
                            <MenuItem
                                onClick={handleClose}
                                component={NavLink}
                                to='/profile'
                            >
                                Profile
                            </MenuItem>


                            <MenuItem
                                onClick={handleLogout}
                            // component={NavLink}
                            // to='/login'
                            >
                                Logout
                            </MenuItem>
                        </Menu>
                    </Toolbar>
                </AppBar>
            </Box>
        </>
    )
}

export default Navbar

