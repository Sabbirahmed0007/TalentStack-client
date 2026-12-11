import React, { useContext, useState } from 'react';
import logoimg from '../assets/Glossy TalentStack Tech Emblem main-logo.png'
import { NavLink } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Navbar = () => {
    const { user, logOut } = useContext(AuthContext);
    // console.log('users', user['providerData'][0].photoURL);
    // console.log(user.photoURL);


    const [isOpen, setIsOpen] = useState(false);


    const navLinks = <div className="flex flex-col md:flex-row md:mx-1 items-start md:items-center justify-center">
        <li className='list-none'><NavLink to={'/'} className={({ isActive }) => isActive ? "my-2 text-sm leading-5 transition-colors duration-300 transform dark:text-red-600 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:mx-4 md:my-0 text-red-600" : "my-2 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:mx-4 md:my-0"}>Home</NavLink></li>

        <li className='list-none'>
            {
                user ? <button className='cursor-pointer text-sm' onClick={logOut}>LogOut</button> : <NavLink to={'/register'} className={({ isActive }) => isActive ? "my-2 text-sm leading-5 transition-colors duration-300 transform dark:text-red-600 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:mx-4 md:my-0 text-red-600" : "my-2 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:mx-4 md:my-0"}>Register</NavLink>
            }

        </li>


        {/* Profile */}
        <li className='list-none hidden md:flex'>
            {
                user ? user?.photoURL === null ? <div className="avatar md:mx-4 md:my-0">
                    <div className="w-12 rounded-full ring-1">
                        <img alt="Tailwind-CSS-Avatar-component" src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
                    </div>
                </div> : <NavLink className="avatar avatar-online md:mx-4 md:my-0">
                    <div className="w-12 rounded-full">
                            <img alt="Tailwind-CSS-Avatar-component" src={user?.photoURL}
                            referrerPolicy='no-referrer'
                            />
                    </div>
                </NavLink> : <NavLink className="avatar avatar-online md:mx-4 md:my-0">
                        <div className="w-12 rounded-full">
                            <img
                                alt="Default avatar"
                                src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
                            />
                        </div>
                </NavLink>
            }


        </li>
    </div>

    return (
        <div>

            <nav className="relative bg-white shadow dark:bg-gray-800">
                <div className="container px-6 py-3 mx-auto">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <a href="/">
                                    <img className="w-38 " src={logoimg} alt="" />
                                </a>

                                {/* <!-- Search input on desktop screen --> */}
                                <div className="hidden mx-10 md:block">
                                    <div className="relative">
                                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                            <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none">
                                                <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                            </svg>
                                        </span>

                                        <input type="text" className="w-full py-2 pl-10 pr-4 text-gray-700 bg-white border rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:outline-none focus:ring focus:ring-opacity-40 focus:ring-blue-300" placeholder="Search" />
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Mobile menu button --> */}
                            <div className="flex lg:hidden">
                                <div className="flex lg:hidden">
                                    <button
                                        onClick={() => setIsOpen(!isOpen)}
                                        type="button"
                                        className="text-gray-500 dark:text-gray-200"
                                        aria-label="Toggle menu"
                                    >
                                        {user ? (
                                            <div className="avatar avatar-online">
                                                <div className="w-12 rounded-full">
                                                    <img
                                                        alt={`${user?.displayName}'s profile`}
                                                        src={
                                                            user?.photoURL ||
                                                            "https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
                                                        }
                                                        referrerPolicy="no-referrer"
                                                    />
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="avatar">
                                                <div className="w-12 rounded-full">
                                                    <img
                                                        alt="Default avatar"
                                                        src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Mobile Menu open: "block", Menu closed: "hidden" --> */}
                        <div className={`${isOpen ? 'translate-x-0 opacity-100' : 'opacity-0 -translate-x-full'} absolute inset-x-0 z-50 w-full px-6 py-2 transition-all duration-300 ease-in-out bg-white top-18 dark:bg-gray-800 md:mt-0 md:p-0 md:top-0 md:relative md:bg-transparent md:w-auto md:opacity-100 md:translate-x-0 md:flex md:items-center `}>
                            <div >
                                {navLinks}

                            </div>

                            {/* <!-- Search input on mobile screen --> */}
                            <div className="my-4 md:hidden">
                                <div className="relative">
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                        <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none">
                                            <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                                        </svg>
                                    </span>

                                    <input type="text" className="w-full py-2 pl-10 pr-4 text-gray-700 bg-white border rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:outline-none focus:ring focus:ring-opacity-40 focus:ring-blue-300" placeholder="Search" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <div className="py-3 mt-3 -mx-3 overflow-y-auto whitespace-nowrap scroll-hidden">
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">News</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Articles</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Videos</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Tricks</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">PHP</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Laravel</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Vue</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">React</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Tailwindcss</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Meraki UI</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">CPP</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">JavaScript</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Ruby</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Mysql</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Pest</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">PHPUnit</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Netlify</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">VS Code</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">PHPStorm</a>
            <a className="mx-4 text-sm leading-5 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:underline md:my-0" href="#">Sublime</a>
        </div> */}
                </div>
            </nav>
        </div>
    );
};

export default Navbar;