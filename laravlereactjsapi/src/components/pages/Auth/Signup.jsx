import React from 'react'

import { useState } from 'react'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import CssBaseline from '@mui/material/CssBaseline'
import TextField from '@mui/material/TextField'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import Typography from '@mui/material/Typography'
import Container from '@mui/material/Container'
import Alert from '@mui/material'
import axios from 'axios'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { Link, useNavigate } from "react-router-dom"

import { storeToken } from '../../../services/LocalStorageService'

const Signup = () => {

    const theme = createTheme();
    const navigate = useNavigate();

    const [error, setError] = useState({
        status: false,
        msg:'',
        type:''

    });

    const handleSubmit = (e) => {

        e.preventDefault();

        let formData = new FormData(e.currentTarget)

        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password'),
            password_confirmation: formData.get('password_confirmation'),
        }

        axios.post(`http://127.0.0.1:8000/api/register`, formData).then((response) => {
           
        if(response){
            if(response.data.success==="success"){
                navigate("/login");
            }if (response.data.status === "failed"){
                console.error(error)
            }
        }

        }).catch((error) => {
            console.error(error);
        })

        // if (data.name && data.email && data.password && data.password_confirmation) {

        //     if (data.password === data.password_confirmation) {

        //         console.log(data)
        //         document.getElementById('sign-form').reset()

        //         setError({ status: true, msg: "Registration Successful", type: 'success' })
        //         navigate('/login')
        //     } else {
        //         setError({ status: true, msg: "Password and Confirm Password Doesn't Match", type: 'error' })
        //     }
        // } else {
        //     setError({ status: true, msg: "All Fields are Required", type: 'error' })
        // }
    }
    return (
        <>
            <ThemeProvider theme={theme}>
                <Container component="main" maxWidth="xs">
                    <CssBaseline />

                    <Box
                        sx={{
                            marginTop: 8,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                        }}
                    >
                        <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                            <LockOutlinedIcon />
                        </Avatar>
                        <Typography component="h1" variant="h5">
                            Sign up
                        </Typography>

                        <Box component="form" noValidate id="sign-form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <TextField
                                        autoComplete="given-name"
                                        name="name"
                                        required
                                        fullWidth
                                        id="name"
                                        label="Name"
                                        autoFocus
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        required
                                        fullWidth
                                        id="email"
                                        label="Email"
                                        name="email"
                                        autoComplete="family-name"
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <TextField
                                        required
                                        fullWidth
                                        name="password"
                                        label="Password"
                                        type="password"
                                        id="password"
                                        autoComplete="new-password"
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        required
                                        fullWidth
                                        name="password_confirmation"
                                        label="Confirm Password"
                                        type="password"
                                        id="password_confirmation"
                                        autoComplete="new-password"
                                    />
                                </Grid>
                            </Grid>
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                sx={{ mt: 3, mb: 2 }}
                            >
                                Sign Up
                            </Button>
                            <Grid container justifyContent="flex-end">
                                <Grid item>
                                    <Link to="/login">
                                        Already have an account? Sign in
                                    </Link>
                                </Grid>
                            </Grid>
                        </Box>
                        {/* {error.status ? <Alert severity={error.type}>{error.msg}</Alert> : ''} */}
                    </Box>
                </Container>
            </ThemeProvider>
        </>
    )
}

export default Signup