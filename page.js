import Image from "next/image";
import getStripe from '@/utils/get-stripe'
import Head from 'next/head';

import { SignedIn,SignedOut, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'
import { Container, Grid, Box, Typography, AppBar, Toolbar, Button } from '@mui/material'

export default function Home() {
  return ( 
    <Container maxWidth="lg">
<Head>
  <title>Flashcard Saas</title>
  <meta name="description" content="Create flashcard from your text"/>
</Head>

<AppBar position="static">
  <Toolbar>
    <Typography variant="h6" style={{flexGrow: 1}}>
      Flashcard SaaS
    </Typography>
    <SignedOut>
      <Button color="inherit" href="/sign-in">Login</Button>
      <Button color="inherit" href="/sign-up">Sign Up</Button>
    </SignedOut>
    <SignedIn>
      <UserButton />
    </SignedIn>
  </Toolbar>
</AppBar>

<Box sx={{textAlign: 'center', my: 4}}>
  <Typography variant="h2" component="h1" gutterBottom>
    Welcome to Flashcard SaaS
  </Typography>
  <Typography variant="h5" component="h2" gutterBottom>
    The easiest way to create flashcards from your text.
  </Typography>
  <Button variant="contained" color="primary" sx={{mt: 2, mr: 2}} href="/generate">
    Get Started
  </Button>
  <Button variant="outlined" color="primary" sx={{mt: 2}}>
    Learn More
  </Button>
</Box>
<Box sx={{my: 6}}>
  <Typography variant="h4" component="h2" gutterBottom>Features:</Typography>
  <Grid container spacing={4}>
    <Grid item xs={12} md={4}>
      <Typography variant ="h6">Smart Flashcard</Typography>
      <Typography>Simply input your text and let our software do the rest! New and imporved method of creating flashcards. </Typography>
    </Grid>
    <Grid item xs={12} md={4}>
      <Typography variant ="h6">Easily Accessible</Typography>
      <Typography>This software can be accessed through any device with no limit! Feel free to share with friends and family!</Typography>
    </Grid>
    <Grid item xs={12} md={4}>
      <Typography variant ="h6">Competitve Rates</Typography>
      <Typography>For only $9.99 never fail an exam ever again! 9/10 students say that this software helped them ace their exams. </Typography>
    </Grid>
  </Grid>
</Box>
    </Container>

  )
}
