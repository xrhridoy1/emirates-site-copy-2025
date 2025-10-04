import React from 'react';

const dicover = [
    {
        id: 1,
        title: 'CABIN FEATURES',
        subtitle: 'First Class',
        buttonText: 'Learn more',
        image: 'https://c.ekstatic.net/ecl/food/first-class-dessert-w800x600.jpg?h=Wxf9CC7WhFAck7s5_QF1oA'
    },
    {
        id: 2,
        title: 'CABIN FEATURES',
        subtitle: 'Business Class',
        buttonText: 'Learn more',
        image: 'https://c.ekstatic.net/ecl/food/business-class-meal-w800x600.jpg?h=MvOq0t5vAseWLn6fdsIGVg'
    },
    {
        id: 3,
        title: 'CABIN FEATURES',
        subtitle: 'Premium Economy',
        buttonText: 'Learn more',
        image: 'https://c.ekstatic.net/ecl/food/premium-economy-menu-w800x600.jpg?h=nUi11H3iz4bSSPJ0xdtGxQ'
    },
    {
        id: 4,
        title: 'CABIN FEATURES',
        subtitle: 'Economy Class',
        buttonText: 'Learn more',
        image: 'https://c.ekstatic.net/ecl/food/economy-class-chocolate-dessert-w800x600.jpg?h=8IPeHQHGlgz6DFNMUYc9bQ'
    }
];


const IncredibleJourney = () => {
    return (
        <div className='background-image-emirates relative'>
            <div className='main-width py-10'>
                <div className='flex flex-col gap-5 items-center pb-15'>
                    <small className='uppercase tracking-widest font-myfont text-slate-600'>Flying with Emirates</small>
                    <h1 className='text-5xl font-sharp-font font-medium '>Make it an incredible journey</h1>
                    <p className='text-sm text-slate-600'>Explore the Emirates experience and plan an unforgettable trip beyond your flight.</p>
                </div>
                <div className='grid  lg:grid-cols-2 gap-4  '>
                    <div className='border overflow-hidden rounded border-slate-200 relative bg-white card-shadow '>
                        <div className=' flex flex-col gap-1 absolute top-0 w-full p-2 md:p-10 z-1'>
                            <p className='pb-4 font-myfont uppercase tracking-[5px] text-xs text-slate-700'>DUBAI AND THE UAE</p>
                            <h3 className='text-5xl font-medium font-sharp-font tracking-wide'>Discover Dubai</h3>
                            <p className='bg-red-500 h-[2px] w-10 '></p>
                            <p className='text-xs font-myfont text-slate-700'>Learn more</p>
                        </div>
                        <div className='lg:absolute pt-20 lg:bottom-0 '>
                            <img src="https://c.ekstatic.net/ecl/destinations/middle-east/united-arab-emirates/skyline-view-from-la-mer-dubai-d800x600.jpg?h=1lLEz9pkMAA61cgn39sKGQ" alt="" className='h-full w-full ' />
                        </div>
                    </div>

                    <div className='grid sm:grid-cols-2 gap-4'>
                        {
                            dicover.map(x => (
                                <div key={x.id} className='border overflow-hidden rounded border-slate-200 relative bg-white card-shadow'>
                                    <div className=' flex flex-col px-2 md:items-center gap-1 pt-5 absolute top-0 w-full'>
                                        <p className='pb-4 font-myfont uppercase tracking-[5px] text-xs text-slate-700'>{x.title}</p>
                                        <h3 className='text-2xl font-medium font-sharp-font tracking-wide'>{x.subtitle}</h3>
                                        <p className='bg-red-500 h-[2px] w-10 '></p>
                                        <p className='text-xs font-myfont text-slate-700'>{x.buttonText}</p>
                                    </div>
                                    <div className='pt-25'>
                                        <img src={x.image} alt="" className='sm:h-40 w-full ' />
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IncredibleJourney;