import React from 'react';
import { FaFacebookF, FaYoutube, FaInstagram, FaSnapchatGhost } from "react-icons/fa";
import { FaXTwitter, FaLinkedinIn, FaTiktok } from "react-icons/fa6";



const Subscribtion = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
            <div>
                <big className='footer-top-text '>Subscribe to our special offers</big>
                <div className='text-[#a9a9a9]'>
                    <p>Save with our latest fares and offers. <p className='underline hover:bg-[#424242] w-fit cursor-pointer'>Unsubscribe or change your preferences</p></p>
                    <div className='py-3 '>
                        <form action="" className='flex justify-between flex-col md:flex-row gap-5 '>
                            <div class="relative w-full">
                                <input
                                    type="text"
                                    id="user-input"
                                    class="peer w-full rounded border-2 border-gray-300  px-4 pb-2 pt-4 placeholder-transparent outline-none bg-white text-black"
                                    placeholder=""
                                />
                                <label
                                    for="user-input"
                                    class="pointer-events-none absolute left-0 top-3 ml-4 origin-[0] -translate-y-3 scale-80 transform text-sm text-black duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-80 peer-placeholder-shown:text-base peer-focus:-translate-y-3 "
                                >
                                    Enter your email
                                </label>
                            </div>
                            <button className='border border-white px-5 py-2 text-white hover:bg-white hover:text-black rounded'>Subscribe</button>
                        </form>
                    </div>
                    <p>For details on how we use your information, please see our <span className='underline hover:bg-[#424242] cursor-pointer'>privacy policy.</span></p>
                </div>
            </div>
            <div >
                <big className='footer-top-text '>Emirates App</big>
                <p className='text-[#a9a9a9]'>Book and manage your flights on the go.</p>
                <div className='flex flex-wrap gap-2 py-5'>
                    <img src="https://c.ekstatic.net/ecl/logos/appstore/apple-en.svg" alt="" />
                    <img src="https://c.ekstatic.net/ecl/logos/appstore/google-en.svg" alt="" />
                    <img src="https://c.ekstatic.net/ecl/logos/appstore/huawei-logo-english.svg" alt="" />
                </div>
            </div>
            <div>
                <big className='footer-top-text'>Connect with us</big>
                <p className='text-[#a9a9a9]'>Share your Emirates experience.</p>
                <div className='flex justify-center  flex-wrap md:flex-nowrap gap-3 py-5'>
                    <p className='w-full bg-black p-2 text-xl flex justify-center rounded'  >
                        <FaFacebookF />
                    </p>
                    <p className='w-full bg-black p-2 text-xl flex justify-center rounded'  >
                        <FaXTwitter />
                    </p>
                    <p className='w-full bg-black p-2 text-xl flex justify-center rounded'  >
                        <FaLinkedinIn />
                    </p>
                    <p className='w-full bg-black p-2 text-xl flex justify-center rounded'  >
                        <FaYoutube />
                    </p>
                    <p className='w-full bg-black p-2 text-xl flex justify-center rounded'  >
                        <FaInstagram />
                    </p>
                    <p className='w-full bg-black p-2 text-xl flex justify-center rounded'  >
                        <FaSnapchatGhost />
                    </p>
                    <p className='w-full bg-black p-2 text-xl flex justify-center rounded'  >
                        <FaTiktok />
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Subscribtion;