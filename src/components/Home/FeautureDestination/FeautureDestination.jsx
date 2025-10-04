import React from 'react';

const flightDeals = [
    {
        id: 1,
        country: "United Arab Emirates",
        city: "Dubai",
        offer: "Book Economy Class Return until 27 Sep 25",
        price: "BDT 60,873*",
        image: "https://c.ekstatic.net/shared/images/destination/v1/airports/DXB/810x270.jpg"
    },
    {
        id: 2,
        country: "United Kingdom",
        city: "London",
        offer: "Book Economy Class Return until 27 Sep 25",
        price: "BDT 127,134*",
        image: "https://c.ekstatic.net/shared/images/destination/v1/airports/LHR/810x270.jpg"
    },
    {
        id: 3,
        country: "United States",
        city: "New York",
        offer: "Book Economy Class Return until 27 Sep 25",
        price: "BDT 137,668*",
        image: "https://c.ekstatic.net/shared/images/destination/v1/airports/JFK/810x270.jpg"
    },
    {
        id: 4,
        country: "United States",
        city: "Washington, D.C.",
        offer: "Book Economy Class Return until 27 Sep 25",
        price: "BDT 174,901*",
        image: "https://c.ekstatic.net/shared/images/destination/v1/airports/IAD/810x270.jpg"
    },
    {
        id: 5,
        country: "United States",
        city: "Dallas",
        offer: "Book Economy Class Return until 27 Sep 25",
        price: "BDT 180,780*",
        image: "https://c.ekstatic.net/shared/images/destination/v1/airports/DFW/810x270.jpg"
    },
    {
        id: 6,
        country: "Canada",
        city: "Toronto",
        offer: "Book Economy Class Return until 27 Sep 25",
        price: "BDT 229,650*",
        image: "https://c.ekstatic.net/shared/images/destination/v1/airports/YYZ/810x270.jpg"
    }
];


const FeautureDestination = () => {
    return (
        <div className='main-width my-3'>
            <div className='md:text-center relative'>
                <h1 className='text-xl'>Featured destinations from <b>Dhaka</b></h1>
                <img src="https://c.ekstatic.net/ecl/logos/best-price-logos/best-price-bd.svg?h=NUEbT4_uCBILjRyglNoxtA" alt="" className='hidden sm:block h-10 absolute right-0 top-0' />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 lg:gap-15 my-10'>
                {
                    flightDeals.map(x => (
                        <div key={x.id} className='card-shadow rounded overflow-hidden my-own-focus cursor-pointer bg-white'>
                            <img src={x.image} alt="" />
                            <div className='text-center py-3'>
                                <small className='uppercase font-sharp-font tracking-[5px] text-slate-600 text-xs'>{x.country}</small>
                                <h1 className='text-2xl font-bold font-myfont tracking-tight'>{x.city}</h1>
                                <small>{x.offer}</small>
                                <h3 className='text-xl font-medium '>from {x.price}</h3>
                            </div>
                        </div>
                    ))
                }
            </div>

            <div className='flex gap-6 flex-col md:flex-row md:justify-center items-center'>
                <p className='underline hover:no-underline cursor-pointer order-3 md:order-1'>Explore more destinations</p>
                <button className='border-1 py-2 px-15 bg-white rounded cursor-pointer card-shadow font-medium order-1 md:order-2' >See more fares</button>
                <p className='underline hover:no-underline cursor-pointer order-2 md:order-3'>Be inspired by our route map</p>
            </div>
            <div className='text-center'>
                <small >*Terms and conditions apply</small>
            </div>

        </div>
    );
};

export default FeautureDestination;