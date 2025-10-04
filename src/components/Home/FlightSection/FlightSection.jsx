import React from 'react';
import { FaHotel, FaCar, FaUserTie, FaHandshake, FaShuttleVan } from "react-icons/fa";
import { MdOutlineTour } from "react-icons/md";
import HorizontalScroll from '../AboutUs/HorizontalScroll/HorizontalScroll';



const services = [
    {
        id: 1,
        name: "Hotels",
        icon: <FaHotel />,
        link: "#"
    },
    {
        id: 2,
        name: "Car rentals",
        icon: <FaCar />,
        link: "#"
    },
    {
        id: 3,
        name: "Tours & activities",
        icon: <MdOutlineTour />,
        link: "#"
    },
    {
        id: 4,
        name: "Chauffeur-drive",
        icon: <FaUserTie />,
        link: "#"
    },
    {
        id: 5,
        name: "Meet & Greet",
        icon: <FaHandshake />,
        link: "#"
    },
    {
        id: 6,
        name: "Airport transfers",
        icon: <FaShuttleVan />,
        link: "#"
    }
];

const FlightSection = () => {
    const scrollRef = HorizontalScroll();
    return (
        <div className='main-width my-15'>
            <div className=' rounded overflow-x-auto border border-gray-300 bg-white hidden lg:flex' ref={scrollRef}>
                {services.map((item) => (
                    // <div className=' '>
                    <div key={item.id} className="flex flex-col items-center p-4 hover:border-b-emirates-red border-x w-full border-gray-300  group transition cursor-pointer hover:border-b-4 border-y-transparent border-y-4">
                        <div className="text-3xl text-gray-400 group-hover:text-gray-600">{item.icon}</div>
                        <p href={item.link} className="mt-2  group-hover:no-underline underline text-gray-500 group-hover:text-gray-600 group-hover:font-bold">
                            {item.name}
                        </p>
                    </div>
                    // </div>
                ))}
            </div>
            <div className=' rounded overflow-x-auto  flex gap-2' ref={scrollRef}>
                {services.map((item) => (
                    // <div className=' '>
                    <div key={item.id} className="flex flex-col items-center p-4 w-40 bg-white  group transition  lg:hidden cursor-pointer hover:border-b-4 border-y-transparent border-y-4 flex-shrink-0 snap-center shadow-md">
                        <div className="text-3xl text-black ">{item.icon}</div>
                        <p href={item.link} className="mt-2  group-hover:no-underline underline text-black">
                            {item.name}
                        </p>
                    </div>
                    // </div>
                ))}
            </div>
        </div>
    );
};

export default FlightSection;