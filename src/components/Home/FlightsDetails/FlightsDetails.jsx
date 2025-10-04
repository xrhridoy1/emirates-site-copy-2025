import React, { useState } from 'react';
import { GiCommercialAirplane } from "react-icons/gi";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosBookmark } from "react-icons/io";
import { RiFlightLandFill } from "react-icons/ri";
import { IoTime } from "react-icons/io5";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';





const FlightsDetails = () => {
    const [details, setDetails] = useState('search');

    const [route, setRoute] = useState(true);
    const [flightNumber, setFlightNumber] = useState(false);

    const handelRoute = () => {
        setFlightNumber(false);
        setRoute(true)
    }
    const handleFlight = () => {
        setRoute(false);
        setFlightNumber(true);
    }

    const [flightNumberNext, setFlightNumberNext] = useState(false);
    const [routeNext, setRouteNext] = useState(true);


    const handelRouteNext = () => {
        setFlightNumberNext(false);
        setRouteNext(true)
    }
    const handleFlightNext = () => {
        setRouteNext(false);
        setFlightNumberNext(true);
    }

    return (
        <div className='main-width mt-10 transition'>
            <div className=' bg-white rounded overflow-hidden shadow shadow-gray-400'>
                <div className='grid grid-cols-2 lg:grid-cols-4 lg:border-b   border-slate-300 overflow-hidden'>

                    <button
                        onClick={() => setDetails('search')}
                        className={
                            `${details === 'search' ? 'flight-button-active' : 'flight-details-button '
                            }`}
                    ><GiCommercialAirplane className='text-2xl' /> <span>Search Flights</span></button>



                    <button
                        onClick={() => setDetails('manage')}
                        className={
                            `${details === 'manage' ? 'flight-button-active' : 'flight-details-button '
                            }`}
                    ><IoIosBookmark className='text-2xl' /> <span>Manage Bokking / Check in</span></button>


                    <button
                        onClick={() => setDetails('flight')}
                        className={
                            `${details === 'flight' ? 'flight-button-active' : 'flight-details-button '
                            }`}
                    ><RiFlightLandFill className='text-2xl' /> <span>What's on your flight </span></button>

                    <button
                        onClick={() => setDetails('status')}
                        className={
                            `${details === 'status' ? 'flight-button-active' : 'flight-details-button '
                            }`}
                    ><IoTime className='text-2xl' /> <span>Flight status</span></button>
                </div>
                <div className='hidden lg:block p-3 '>
                    {
                        details === 'search' && (
                            <>
                                <div className='flex justify-end transition'>
                                    <p className='flex items-center underline  text-red-500 hover:no-underline hover:bg-slate-100 w-fit'>Advanced search: multi-city, promo codes, flydubai and partner airlines <IoIosArrowForward /></p>
                                </div>
                                <div className='flex gap-5 mt-5'>
                                    <TextField className='w-full' id="outlined-basic" label="Departure Airport" variant="outlined" />
                                    <TextField className='w-full' id="outlined-basic" label="Arrival Airport" variant="outlined" />
                                    <Button className='w-96' variant="contained" href="#contained-buttons" color="error">
                                        Continue
                                    </Button>
                                </div>
                            </>
                        )
                    }
                    {
                        details === 'manage' && (
                            <>
                                <div className='flex justify-start transition'>
                                    <p className=' underline  text-red-500 hover:no-underline hover:bg-slate-100 w-fit'>Log in to view your trips </p>
                                </div>
                                <div className='flex gap-5 mt-5'>
                                    <TextField className='w-full' id="outlined-basic" label="Last Name" variant="outlined" />
                                    <TextField className='w-full' id="outlined-basic" label="Booking Referrence" variant="outlined" />
                                    <Button className='w-full' variant="contained" href="#contained-buttons" color="error">
                                        Manage Booking
                                    </Button>
                                    <Button className='w-full' variant="contained" href="#contained-buttons" color="error">
                                        Check in
                                    </Button>
                                </div>
                            </>
                        )
                    }

                    {
                        details === 'flight' && (
                            <>
                                <div className='flex justify-start transition'>
                                    <RadioGroup
                                        row
                                        aria-labelledby="demo-row-radio-buttons-group-label"
                                        name="row-radio-buttons-group"
                                    >
                                        <FormControlLabel value="Route" control={<Radio />} label="Route" onChange={handelRoute} />
                                        <FormControlLabel value="Flight Number" control={<Radio />} label="Flight Number" onChange={handleFlight} />
                                    </RadioGroup>
                                </div>
                                <div className='flex gap-5 mt-5'>
                                    {
                                        route && (
                                            <>
                                                <TextField className='w-full' id="outlined-basic" label="Departuare Airport" variant="outlined" />
                                                <TextField className='w-full' id="outlined-basic" label="Arrival airport" variant="outlined" />
                                                <TextField className='w-full' id="outlined-basic" label="Departing" variant="outlined" />
                                                <Button className='w-[500px]' variant="contained" href="#contained-buttons" color="error">
                                                    See what's on
                                                </Button>
                                            </>
                                        )
                                    }
                                    {
                                        flightNumber && (
                                            <>
                                                <TextField className='w-full' id="outlined-basic" label="Flight Number" variant="outlined" />
                                                <TextField className='w-full' id="outlined-basic" label="Departing" variant="outlined" />
                                                <Button className='w-[500px]' variant="contained" href="#contained-buttons" color="error">
                                                    See what's on
                                                </Button>
                                            </>
                                        )
                                    }
                                </div>
                            </>
                        )
                    }
                    {
                        details === 'status' && (
                            <>
                                <div className='flex justify-start transition'>
                                    <RadioGroup
                                        row
                                        aria-labelledby="demo-row-radio-buttons-group-label"
                                        name="row-radio-buttons-group"
                                    >
                                        <FormControlLabel value="Route" control={<Radio />} label="Route" onChange={handelRouteNext} />
                                        <FormControlLabel value="Flight Number" control={<Radio />} label="Flight Number" onChange={handleFlightNext} />
                                    </RadioGroup>
                                </div>
                                <div className='flex gap-5 mt-5'>
                                    {
                                        routeNext && (
                                            <>
                                                <TextField className='w-full' id="outlined-basic" label="Departuare Airport" variant="outlined" />
                                                <TextField className='w-full' id="outlined-basic" label="Arrival airport" variant="outlined" />
                                                <TextField className='w-full' id="outlined-basic" label="Date" variant="outlined" />
                                                <Button className='w-[500px]' variant="contained" href="#contained-buttons" color="error">
                                                    Status
                                                </Button>
                                            </>
                                        )
                                    }
                                    {
                                        flightNumberNext && (
                                            <>
                                                <TextField className='w-full' id="outlined-basic" label="Flight Number" variant="outlined" />
                                                <TextField className='w-full' id="outlined-basic" label="Date" variant="outlined" />
                                                <Button className='w-[500px]' variant="contained" href="#contained-buttons" color="error">
                                                    Status
                                                </Button>
                                            </>
                                        )
                                    }
                                </div>
                            </>
                        )
                    }
                </div>
            </div>
        </div >
    );
};

export default FlightsDetails;