import React from 'react'
import { VscListFlat } from "react-icons/vsc";
import { CiBasketball, CiGift, CiHeart, CiSearch } from "react-icons/ci";
import { FaCartPlus, FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { navBottom } from '../data/nav-bottom-data';

const Navbar = () => {
    return (
        <>
            <div className="flex items-center justify-between gap-10 container mx-auto p-5">
                <img className='w-[70px]' src="/images/logo.svg" alt="" />
                <div className="lg:flex hidden gap-2 items-center">
                    <VscListFlat />
                    <h5 className='font-semibold text-gray-600'>Categories</h5>
                </div>
                <div className="border transition-all duration-[600ms] group lg:flex hidden items-center justify-between overflow-hidden  p-3 relative cursor-pointer border-gray-300 w-full rounded-full">
                    <input
                        type="text"
                        placeholder="Search for anything"
                        className="px-4 outline-none group w-full"
                    />
                    <div className="bg-orange-500 absolute right-3 group-hover:right-0 group-hover:h-[50px] group-hover:w-[50px] cursor-pointer group-hover:rounded-[0] transition-all duration-[100ms] h-[30px] flex justify-center items-center w-[30px] rounded-[400px]">
                        <FaSearch className="text-white font-bold" />
                    </div>
                </div>

                <div className="flex gap-4 items-centerw-full">
                    <Link to='/' className='whitespace-nowrap'>
                        Sign In
                    </Link>
                    <CiHeart className='text-2xl' />
                    <CiGift className='text-2xl' />
                    <FaCartPlus className='text-2xl' />
                </div>

            </div>

            {/* small screen container */}
            <div className="flex lg:hidden items-center justify-between gap-10 container mx-auto p-5">
                <div className="lg:flex  gap-2 items-center">
                    <VscListFlat />
                </div>
                <div className="border transition-all duration-[600ms] group lg:flex items-center justify-between overflow-hidden  p-3 relative cursor-pointer border-gray-300 w-full rounded-full">
                    <input
                        type="text"
                        placeholder="Search for anything"
                        className="px-4 outline-none group w-full"
                    />
                    <div className="bg-orange-500 top-1/2 -translate-y-1/2 absolute right-3 group-hover:right-0 group-hover:h-[50px] group-hover:w-[50px] cursor-pointer group-hover:rounded-[0] transition-all duration-[100ms] h-[30px] flex justify-center items-center w-[30px] rounded-[400px]">
                        <FaSearch className="text-white font-bold" />
                    </div>
                </div>
            </div>
            <ul className="flex gap-10 flex-wrap justify-center">

                {navBottom?.map( ( item, index ) => {
                    return <li className='flex gap-1 items-center' key={index}>
                        {item?.icon} {item?.text}
                    </li>
                } )}
            </ul>

            <hr className="h-[1px] bg-gray-400 mt-4 border-0" />


        </>
    )
}

export default Navbar