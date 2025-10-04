import React from 'react';
import HorizontalScroll from './HorizontalScroll/HorizontalScroll';

const aboutCards = [
    {
        id: 1,
        title: "Our business",
        image: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Our planet",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Our people",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop"
    },
    {
        id: 4,
        title: "Our communities",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
    }
];


const AboutUs = () => {
    const scrollRef = HorizontalScroll();
    return (
        <div className='bg-white py-15'>
            <div className='main-width '>
                <div className='flex flex-col items-center gap-4'>
                    <h1 className='text-3xl font-medium font-sharp-font' > About us</h1 >
                    <p>Learn more about our history, our business and sustainability initiatives</p>
                </div>

                <div className='flex  justify-start lg:justify-center gap-10 mt-10 overflow-x-auto whitespace-nowrap' ref={scrollRef}>
                    {aboutCards.map(x => (
                        <div key={x.id} className=' group transition cursor-pointer flex-shrink-0 snap-center py-10'>
                            <img src={x.image} alt="" className='h-50 w-50  transition rounded-full object-cover group-hover:scale-110 group-hover:shadow-lg shadow-slate-400 group-hover:ring-3 ring-slate-300 ' />
                            <p className='text-center pt-10 font-medium underline'>{x.title}</p>

                        </div>
                    ))}
                </div>
            </div >
        </div >
    );
};

export default AboutUs;