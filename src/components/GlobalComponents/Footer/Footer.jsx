import React from 'react';
import ListMenu from './ListMenu/ListMenu';
import Subscribtion from './Subscribtion/Subscribtion';
const footerMenus = [
    {
        title: "About Us",
        items: [
            "About us",
            "Careers",
            "Media Centre",
            "Our planet",
            "Our people",
            "Our communities",
        ],
    },
    {
        title: "Help",
        items: [
            "Help and Contact",
            "Travel Updates",
            "Special Assistance",
            "Frequently asked questions",
        ],
    },
    {
        title: "Book",
        items: [
            "Book flights",
            "Travel services",
            "Transportation",
            "Planning your trip",
        ],
    },
    {
        title: "Manage",
        items: [
            "Check-in",
            "Manage your booking",
            "Chauffeur drive",
            "Flight status",
        ],
    },
];
const travelMenus = [
    {
        title: "Before you fly",
        items: [
            "Baggage",
            "Visa and passport information",
            "Health",
            "Travel information",
            "Dubai International",
            "To and from the airport",
            "Rules and notices"
        ]
    },
    {
        title: "Where we fly",
        items: [
            "Route map",
            "Africa",
            "Asia and Pacific",
            "Europe",
            "The Americas",
            "The Middle East",
            "Flights to all countries/territories",
        ]
    },
    {
        title: "Experience",
        items: [
            "Cabin features",
            "Shop Emirates",
            "What's on your flight",
            "Inflight entertainment",
            "Dining",
            "Our lounges",
            "Dubai Stopover"
        ]
    },
    {
        title: "Loyalty",
        items: [
            "Log in to Emirates Skywards",
            "Join Emirates Skywards",
            "Our partners",
            "Business Rewards benefits",
            "Register your company",
            "Emirates Skywards Programme Rules"
        ]
    }
];

const footerLinks = [
    { id: 1, name: "Accessibility statement", url: "/accessibility-statement" },
    { id: 2, name: "Contact us", url: "/contact-us" },
    { id: 3, name: "Privacy policy", url: "/privacy-policy" },
    { id: 4, name: "Terms and conditions", url: "/terms-and-conditions" },
    { id: 5, name: "Cookie Policy", url: "/cookie-policy" },
    { id: 6, name: "Cybersecurity", url: "/cybersecurity" },
    { id: 7, name: "Modern Slavery Act transparency statement", url: "/modern-slavery-act" },
    { id: 8, name: "Sitemap", url: "/sitemap" },
];


const Footer = () => {
    return (
        <div className='bg-[#333333] text-white'>
            <div className='main-width pt-10 ' >
                <ListMenu data={footerMenus} />
                <hr className='my-5  border-[#707070] ' />
                <ListMenu data={travelMenus} />
                <hr className='my-5  border-[#707070] ' />
                <Subscribtion />
                <hr className='my-5  border-[#707070] ' />
                <div className='grid grid-cols-1  md:grid-cols-2 gap-5 pb-10'>
                    <small>Address: South Breeze Square, (7th and 8th Floor ) New 90 , Old 52 Gulshan Avenue, Dhaka 1212 | E-TIN Number: 614350241764</small>
                    <small>BIN number: 000903948-0101| Emirates (Branch) | Telephone number: +880 960 900 1133</small>
                </div>


                <div className='flex gap-3 relative '>
                    <div className='pb-2'>
                        <hr className='my-4 border-[#707070] ' />
                        <ul className='flex flex-wrap flex-col md:flex-row space-x-6'>
                            {
                                footerLinks.map(x => (
                                    <li className='text-[#a9a9a9] hover:bg-[#424242] w-fit cursor-pointer hover:underline text-[15px]' key={x.id}>{x.name}</li>
                                ))
                            }
                        </ul>
                        <small className=' pt-3 block'>© 2025 The Emirates Group. All Rights Reserved.</small>
                    </div>
                    <div className='  bg-red-600 absolute bottom-0 right-0 md:static'>
                        <img src="https://c.ekstatic.net/ecl/logos/emirates/emirates-logo-badge.svg?h=d-52wmsnqryhi7L83BAKpg" alt="" className='w-15 h-20 md:w-25 md:h-full self-start' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;