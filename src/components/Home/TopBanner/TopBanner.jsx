import React from 'react';

const TopBanner = () => {
    return (
        <div className='bg-banner-image font-myfont text-white'>
            <div className='main-width '>
                <div className='flex flex-col-reverse lg:flex-row justify-between '>
                    <div className='italic mt-10 lg:mt-25'>
                        <p className='text-xl lg:text-3xl'>Stretch out in</p>
                        <h1 className='text-5xl font-sharp-font md:text-8xl tracking-tighter font-bold'>PREMIUM ECONOMY</h1>
                        <p className='text-xl lg:text-3xl text-end'>now on selected routes</p>
                        <div className='text-end mt-3 font-myfont not-italic'>
                            <button className='bg-emirates-red font-bold px-4 cursor-pointer py-3 rounded hover:shadow-2xl shadow-black'> Learn More</button>
                        </div>
                    </div>
                    <div className='flex justify-end mt-10 '>
                        <img src="https://c.ekstatic.net/ecl/logos/emirates/emirates-fly-better-white.svg?h=ASXr1bEvRLq6igZoljExYw" alt="" className='h-8 lg:h-15' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBanner;