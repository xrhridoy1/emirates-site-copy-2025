import React, { useState } from 'react';

const Manage = ({ isOpen, setIsOpen }) => {
    const [emirates, setEmirates] = useState('book-flights');

    const handleClick = () => {
        setIsOpen('');
        setIsOpen("manage-sectioin")
    }

    return (
        <div className='dropdown-content' >
            <button className='navbar-style focus:bg-black' onClick={handleClick}>
                MANAGE
            </button>
            {
                isOpen === 'manage-sectioin' &&
                <>
                    <div className='  w-full  absolute left-0 bg-white text-black ' onMouseLeave={() => setIsOpen('')}>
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
                                        >Manage </button>
                                        <button
                                            onMouseEnter={() => setEmirates('online-booking')}
                                            className={
                                                `${emirates === 'online-booking'
                                                    ? 'button-tabs-active' : 'button-tabs-effect'
                                                }`}
                                        >Before You Fly</button>
                                    </div>
                                </div>
                                <div>
                                    <button className='bg-red-500 text-white font-medium py-2 px-4 rounded'>Seacrch Flights</button>
                                </div>  
                            </div>
                        </div>
                        <div>

                        </div>
                        {
                            emirates === 'book-flights' && (
                                <div className='w-full mx-auto max-w-4xl py-5'>
                                    <div className='flex justify-between items-start'>
                                        <h1 className='text-3xl mb-4 text-hover-effect'>Manage your booking</h1>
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
                                        <h1 className='text-3xl mb-4 text-hover-effect'>Before you fly</h1>
                                        <h1 className='text-xl cursor-pointer' onClick={() => setIsOpen(false)}> X</h1>
                                    </div>
                                    <hr className='mb-3 border-slate-300' />
                                    <ul className='grid grid-cols-3'>
                                        <div>
                                            <li className='text-hover-effect'><b>Travel information </b></li>
                                            <li className='text-hover-effect'>Guide to dangerous goods </li>
                                            <li className='text-hover-effect'>Rules and notices </li>
                                        </div>
                                        <div>
                                            <li className='text-hover-effect'><b>Health</b> </li>
                                            <li className='text-hover-effect'>Medical information form (MEDIF)</li>
                                            <li className='text-hover-effect'>Dietary information</li>
                                            <li className='text-hover-effect'>Banned substances in the UAE</li>
                                        </div>
                                        <div>
                                            <li className='text-hover-effect'><b>Dubai International</b> </li>
                                            <li className='text-hover-effect'>Emirates Terminal 3</li>
                                            <li className='text-hover-effect'>To and from the airport</li>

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

export default Manage;