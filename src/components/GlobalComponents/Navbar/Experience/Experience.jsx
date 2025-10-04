import React, { useState } from 'react';

const Experience = ({ isOpen, setIsOpen }) => {
    const [emirates, setEmirates] = useState('book-flights');
    const handleClick = () => {
        setIsOpen('');
        setIsOpen("experience")
    }
    return (
        <div className='dropdown-content ' >
            <button className='navbar-style focus:bg-black' onClick={handleClick}>
                EXPERIANCE
            </button>
            {
                isOpen === 'experience' &&
                <>
                    <div className='  w-full  absolute left-0 bg-white text-black ' onMouseLeave={() => setIsOpen('')} >
                        <div className='border-b bg-slate-50'>


                            <div className='flex justify-between max-w-6xl mx-auto items-center'>
                                <div>
                                    <div className='max-w-6xl mx-auto flex  font-xl  pl-30 '>
                                        <button
                                            onMouseEnter={() => setEmirates('book-flights')}
                                            className={
                                                `${emirates === 'book-flights'
                                                    ? 'button-tabs-active' : 'button-tabs-effect'
                                                }`}
                                        >Book </button>
                                        <button
                                            onMouseEnter={() => setEmirates('online-booking')}
                                            className={
                                                `${emirates === 'online-booking'
                                                    ? 'button-tabs-active' : 'button-tabs-effect'
                                                }`}
                                        >About Booking Online</button>
                                    </div>
                                </div>
                                <div>
                                    <div>
                                        <button className='bg-red-500 text-white font-medium py-2 px-4 rounded'>Seacrch Flights</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {
                            emirates === 'book-flights' && (
                                <div className='w-full mx-auto max-w-4xl py-5'>
                                    <div className='flex justify-between items-start'>
                                        <h1 className='text-3xl mb-4 text-hover-effect'>Book Flights</h1>
                                        <h1 className='text-xl cursor-pointer' onClick={() => setIsOpen('')}> X</h1>
                                    </div>
                                    <hr className='mb-3 border-slate-300' />
                                    <ul className='grid grid-cols-4'>
                                        <div>
                                            <li className='text-hover-effect'><b>Search for a flight</b> </li>
                                            <li className='text-hover-effect'>Flight schedules</li>
                                            <li className='text-hover-effect'>Featured fares</li>
                                            <li className='text-hover-effect'>Special offers</li>
                                            <li className='text-hover-effect'>Best Fare Finder</li>
                                        </div>
                                        <div>
                                            <li className='text-hover-effect'><b>Planning your trip</b> </li>
                                            <li className='text-hover-effect'>Book a hotel</li>
                                            <li className='text-hover-effect'>Tours and activities</li>
                                        </div>
                                        <div>
                                            <li className='text-hover-effect'><b>Travel services</b> </li>
                                            <li className='text-hover-effect'>Meet & Greet</li>
                                            <li className='text-hover-effect'>Dubai Connect</li>
                                        </div>
                                        <div>
                                            <li className='text-hover-effect'><b>Transportation</b></li>
                                            <li className='text-hover-effect'>Airport transfer</li>
                                            <li className='text-hover-effect'>Book a car</li>
                                            <li className='text-hover-effect'>Airline partners</li>
                                        </div>
                                    </ul>
                                </div>
                            )
                        }
                        {
                            emirates === 'online-booking' && (
                                <div className='w-full mx-auto max-w-4xl py-5'>
                                    <div className='flex justify-between items-start'>
                                        <h1 className='text-3xl mb-4 text-hover-effect'>The Emirates App</h1>
                                        <h1 className='text-xl cursor-pointer' onClick={() => setIsOpen(false)}> X</h1>
                                    </div>
                                    <hr className='mb-3 border-slate-300' />
                                    <ul className='grid grid-cols-3'>
                                        <div>
                                            <li className='text-hover-effect'><b>Emirates Best Price guarantee</b> </li>
                                            <li className='text-hover-effect'>Seat selection</li>
                                        </div>
                                        <div>
                                            <li className='text-hover-effect'><b>&nbsp;</b> </li>
                                            <li className='text-hover-effect'>Hold my fare</li>
                                        </div>
                                        <div>
                                            <li className='text-hover-effect'><b>The Emirates App</b> </li>
                                        </div>

                                    </ul>
                                </div>
                            )
                        }
                    </div>

                </>
            }

        </div >

    );
};

export default Experience;