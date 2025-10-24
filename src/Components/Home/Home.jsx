import React from 'react'
import Hero from "./Hero.jsx";
import VisionMission from './Visionmission.jsx';
import Footer from '../Footer/Footer.jsx';
import Programmes from './Programmessection.jsx';
const Home = () => {
  return (
    <>
      <Hero />
      <VisionMission />
      <Programmes />
        <Footer />
    </>
  )
}

export default Home