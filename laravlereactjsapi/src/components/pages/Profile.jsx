import React from 'react'

import { Grid, Typography, CardMedia, Card } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard';
import EmailIcon from '@mui/icons-material/Email'
import FaceIcon from '@mui/icons-material/Face'
import { useEffect, useState } from 'react'
import axios from 'axios'

import { getToken } from '../../services/LocalStorageService'

const Profile = () => {

    const [data, setData] = useState('')

    const token = getToken()

    const config = {
        headers: { Authorization: `Bearer ${token}` }
    }


    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/loggeduser` , config).then((response) => {   
            setData(response.data.user);
        }).catch((error) => {
            console.error(error);
        })
    }, []) 

    return (
        <>
            <Grid container mt={4} sx={{ flexGrow: 1, px: 35 }}>
                <Grid item lg={12} sx={{ backgroundColor: '#467eac', p: 5, color: 'white' }}>
                    <h1><DashboardIcon /> Dashboard</h1>
                    <Typography variant='h5'> <EmailIcon /> Email: {data.email}</Typography>
                    <Typography variant='h6'> <FaceIcon />  Name: {data.name}</Typography>
                </Grid>

                {/* <Grid item sm={8}>
                    <ChangePassword />
                </Grid> */}
            </Grid>
        </>
    )
}

export default Profile