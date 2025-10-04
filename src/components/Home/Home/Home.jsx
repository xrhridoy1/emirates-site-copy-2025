import React from 'react';
import Navbar from '../../GlobalComponents/Navbar/Navbar';
import TopBanner from '../TopBanner/TopBanner';
import FlightsDetails from '../FlightsDetails/FlightsDetails';
import FlightSection from '../FlightSection/FlightSection';
import FeautureDestination from '../FeautureDestination/FeautureDestination';
import Skywards from '../Skywards/Skywards';
import IncredibleJourney from '../IncredibleJourney/IncredibleJourney';
import AboutUs from '../AboutUs/AboutUs';
import Footer from '../../GlobalComponents/Footer/Footer';

const Home = () => {
    return (
        <>
            <Navbar />
            <TopBanner />
            <FlightsDetails />
            <FlightSection />
            <FeautureDestination />
            <Skywards />
            <IncredibleJourney />
            <AboutUs />
            <Footer />
        </>
    );
};

export default Home;