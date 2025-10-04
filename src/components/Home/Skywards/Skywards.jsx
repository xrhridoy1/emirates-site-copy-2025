import React from 'react';

const Skywards = () => {
    return (
        <div className='my-10 select-none'>
            <div className='relative  '>
                <div className='wards-bg'>
                    <div className='main-width text-white text-center '>
                        <div className='flex flex-col justify-evenly h-[400px]'>
                            <div>
                                <small className='uppercase tracking-widest font-myfont'>SkyWard+</small>
                                <h1 className='text-3xl md:text-5xl font-bold font-myfont tracking-tighter mb-4 '>Enhance your ben<span className='border-b-4 border-emirates-red'>efits</span> with Skywards+</h1>
                                <p className='text-sm md:text-base'>Choose from 3 packages loaded with what you love, from airport lounge access and extra baggage allowance, to exclusive Cash+Miles rates and discounts.</p>
                            </div>
                            <div>
                                <button className='bg-white font-medium text-black py-2 px-10 cursor-pointer card-shadow rounded' >Learn More</button>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default Skywards;