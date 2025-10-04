import Book from './Book/Book';
import Manage from './Manage/Manage';
import { useState } from 'react';
import Experience from './Experience/Experience';
import { IoEarth } from "react-icons/io5";
import { BiSearchAlt } from "react-icons/bi";
import { PiUserCircleFill } from "react-icons/pi";
import MobileNavbar from './MobileNavbar/MobileNavbar';


const Navbar = () => {
    const [isOpen, setIsOpen] = useState('');
    const [sideNav, setSideNav] = useState(false);
    return (
        <div className='bg-emirates-nav text-white relative font-myfont'>
            <nav className=' main-width flex justify-between items-center ' >
                <div className='flex  '>
                    <img src="https://cdn.worldvectorlogo.com/logos/emirates-logo-2.svg" alt="" className='w-20   md:w-25 top-0 md:top-5 absolute z-10' />
                    <ul className='flex'>
                        <li className='pr-5'>
                            <div className='w-25 h-full bg-emirates-red'></div>
                        </li>
                        <li className='hidden md:block'>
                            <Book isOpen={isOpen} setIsOpen={setIsOpen} />
                        </li>
                        <li className='hidden md:block'>
                            <Manage isOpen={isOpen} setIsOpen={setIsOpen} />
                        </li>
                        <li className='hidden md:block'>
                            <Experience isOpen={isOpen} setIsOpen={setIsOpen} />
                        </li>
                    </ul>
                </div>
                <div>
                    <ul className='flex items-center'>
                        <li className='navbar-right-side flex'><IoEarth /><span> BD</span></li>
                        <li className='navbar-right-side hidden md:flex'><BiSearchAlt /> </li>
                        <li className='navbar-right-side flex md:hidden'><PiUserCircleFill /></li>
                        <li className='navbar-right-side hidden md:flex '><PiUserCircleFill /> LOG IN</li>
                        <button
                            onClick={() => setSideNav(!sideNav)}
                            className='md:hidden focus:outline-2 outline-gray-500 rounded px-2'> Menu</button>
                    </ul>
                </div>
            </nav>
            {
                sideNav && (
                    <div className='w-[90%] md:hidded absolute right-0 top-0 bg-gray-800 h-[100vh] z-50'>
                        <div className='p-2'>
                            <p className='text-end py-5 px-4 cursor-pointer' onClick={() => setSideNav(false)}>X</p>
                            <MobileNavbar />
                        </div>
                    </div>
                )
            }

        </div>
    );
};

export default Navbar;