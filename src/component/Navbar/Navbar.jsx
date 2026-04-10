'use client'
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Navbar = () => {
    const pathname = usePathname();
    // console.log(pathname);
    const links =<>
        <li><Link href="/" className={` ${pathname === '/' ? "text-blue-500 link" : ""}`}>Home</Link></li>
        <li><Link href="/apps" className={` ${pathname === '/apps' ? "text-blue-600 link" : ""}`}>Apps</Link></li>
        <li><Link href="/install" className={` ${pathname === '/install' ? "text-blue-600 link" : ""}`}>Install Apps</Link></li>
    </>

    return (
        <div className='shadow-sm w-full bg-gray-800'>
            <div className="navbar max-w-7xl mx-auto">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn text-white btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <Link href='/' className="">
                    <Image
                    src="/logo.png"
                    alt=''
                    width={50}
                    height={50}
                    ></Image>
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="text-white menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end">
                <a className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg">Contibute</a>
            </div>
        </div>
        </div>
    );
};

export default Navbar;