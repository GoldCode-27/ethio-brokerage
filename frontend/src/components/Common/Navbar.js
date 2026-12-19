// // // src/components/Common/Navbar.jsx
// // import React, { Fragment } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { useAuth } from '../../context/AuthContext';
// // import { Popover, Transition, Menu } from '@headlessui/react';
// // import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline'; // Adjusted to outline for general use, add solid if needed

// // function classNames(...classes) {
// //     return classes.filter(Boolean).join(' ')
// // }

// // const Navbar = () => {
// //     const { isAuthenticated, user, logout } = useAuth();
// //     const navigate = useNavigate();

// //     const handleLogout = async () => {
// //         await logout();
// //         navigate('/login');
// //     };

// //     return (
// //         <Popover className="relative bg-white shadow-md">
// //             <div className="mx-auto max-w-7xl px-4 sm:px-6">
// //                 <div className="flex items-center justify-between py-4 md:justify-start md:space-x-10">
// //                     <div className="flex justify-start lg:w-0 lg:flex-1">
// //                         <Link to={isAuthenticated ? "/dashboard" : "/"}>
// //                             <span className="sr-only">ETHIO-BROKER-M4S</span>
// //                             {/* You can replace this with your logo */}
// //                             <img
// //                                 className="h-8 w-auto sm:h-10"
// //                                 src="frontend/src/assets/ETHIO.png" // Placeholder logo
// //                                 alt="ETHIO-BROKER-M4S Logo"
// //                             />
// //                         </Link>
// //                     </div>
// //                     <div className="-mr-2 -my-2 md:hidden">
// //                         <Popover.Button className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
// //                             <span className="sr-only">Open menu</span>
// //                             <Bars3Icon className="h-6 w-6" aria-hidden="true" />
// //                         </Popover.Button>
// //                     </div>
// //                     <Popover.Group as="nav" className="hidden space-x-10 md:flex">
// //                         <Link to="/" className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out">
// //                             Home
// //                         </Link>
// //                         {isAuthenticated && (
// //                             <>
// //                                 <Link to="/dashboard" className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out">
// //                                     Dashboard
// //                                 </Link>
// //                                 <Link to="/profile" className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out">
// //                                     Profile
// //                                 </Link>
// //                                 {/* Example of a dropdown menu for authenticated users if you need more links */}
// //                                 <Menu as="div" className="relative z-10">
// //                                     <div>
// //                                         <Menu.Button className="group inline-flex items-center rounded-md bg-white text-base font-medium text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 ease-in-out">
// //                                             <span>More</span>
// //                                             <ChevronDownIcon
// //                                                 className="ml-2 h-5 w-5 text-gray-400 group-hover:text-gray-500"
// //                                                 aria-hidden="true"
// //                                             />
// //                                         </Menu.Button>
// //                                     </div>
// //                                     <Transition
// //                                         as={Fragment}
// //                                         enter="transition ease-out duration-200"
// //                                         enterFrom="opacity-0 translate-y-1"
// //                                         enterTo="opacity-100 translate-y-0"
// //                                         leave="transition ease-in duration-150"
// //                                         leaveFrom="opacity-100 translate-y-0"
// //                                         leaveTo="opacity-0 translate-y-1"
// //                                     >
// //                                         <Menu.Items className="absolute left-1/2 z-10 mt-3 w-screen max-w-xs -translate-x-1/2 transform px-2 sm:px-0">
// //                                             <div className="overflow-hidden rounded-lg shadow-lg ring-1 ring-black ring-opacity-5">
// //                                                 <div className="relative grid gap-6 bg-white px-5 py-6 sm:gap-8 sm:p-8">
// //                                                     <Link to="/settings" className="-m-3 flex items-start rounded-lg p-3 hover:bg-gray-50 transition duration-150 ease-in-out">
// //                                                         <div className="ml-4">
// //                                                             <p className="text-base font-medium text-gray-900">Settings</p>
// //                                                             <p className="mt-1 text-sm text-gray-500">Manage your account preferences.</p>
// //                                                         </div>
// //                                                     </Link>
// //                                                     {/* Add more authenticated links here */}
// //                                                 </div>
// //                                             </div>
// //                                         </Menu.Items>
// //                                     </Transition>
// //                                 </Menu>
// //                             </>
// //                         )}
// //                     </Popover.Group>
// //                     <div className="hidden items-center justify-end md:flex md:flex-1 lg:w-0">
// //                         {!isAuthenticated ? (
// //                             <>
// //                                 <Link
// //                                     to="/login"
// //                                     className="whitespace-nowrap text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
// //                                 >
// //                                     Sign In
// //                                 </Link>
// //                                 <Link
// //                                     to="/register"
// //                                     className="ml-8 inline-flex items-center justify-center whitespace-nowrap rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 transition duration-150 ease-in-out"
// //                                 >
// //                                     Sign Up
// //                                 </Link>
// //                             </>
// //                         ) : (
// //                             <Menu as="div" className="relative ml-3">
// //                                 <div>
// //                                     <Menu.Button className="flex max-w-xs items-center rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
// //                                         <span className="sr-only">Open user menu</span>
// //                                         <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500">
// //                                             <span className="font-medium leading-none text-white">{user?.fname?.[0].toUpperCase() || 'U'}</span>
// //                                         </span>
// //                                         <span className="ml-3 text-base font-medium text-gray-700">{user?.fname} {user?.lname}</span>
// //                                         <ChevronDownIcon
// //                                             className="ml-2 h-5 w-5 text-gray-400 group-hover:text-gray-500"
// //                                             aria-hidden="true"
// //                                         />
// //                                     </Menu.Button>
// //                                 </div>
// //                                 <Transition
// //                                     as={Fragment}
// //                                     enter="transition ease-out duration-100"
// //                                     enterFrom="transform opacity-0 scale-95"
// //                                     enterTo="transform opacity-100 scale-100"
// //                                     leave="transition ease-in duration-75"
// //                                     leaveFrom="transform opacity-100 scale-100"
// //                                     leaveTo="transform opacity-0 scale-95"
// //                                 >
// //                                     <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
// //                                         <Menu.Item>
// //                                             {({ active }) => (
// //                                                 <Link
// //                                                     to="/profile"
// //                                                     className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
// //                                                 >
// //                                                     Your Profile
// //                                                 </Link>
// //                                             )}
// //                                         </Menu.Item>
// //                                         <Menu.Item>
// //                                             {({ active }) => (
// //                                                 <Link
// //                                                     to="/settings"
// //                                                     className={classNames(active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700')}
// //                                                 >
// //                                                     Settings
// //                                                 </Link>
// //                                             )}
// //                                         </Menu.Item>
// //                                         <Menu.Item>
// //                                             {({ active }) => (
// //                                                 <button
// //                                                     onClick={handleLogout}
// //                                                     className={classNames(active ? 'bg-gray-100' : '', 'block w-full text-left px-4 py-2 text-sm text-gray-700')}
// //                                                 >
// //                                                     Sign out
// //                                                 </button>
// //                                             )}
// //                                         </Menu.Item>
// //                                     </Menu.Items>
// //                                 </Transition>
// //                             </Menu>
// //                         )}
// //                     </div>
// //                 </div>
// //             </div>

// //             <Transition
// //                 as={Fragment}
// //                 enter="duration-200 ease-out"
// //                 enterFrom="opacity-0 scale-95"
// //                 enterTo="opacity-100 scale-100"
// //                 leave="duration-100 ease-in"
// //                 leaveFrom="opacity-100 scale-100"
// //                 leaveTo="opacity-0 scale-95"
// //             >
// //                 <Popover.Panel focus className="absolute inset-x-0 top-0 origin-top-right transform p-2 transition md:hidden">
// //                     <div className="divide-y-2 divide-gray-50 rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5">
// //                         <div className="px-5 pt-5 pb-6">
// //                             <div className="flex items-center justify-between">
// //                                 <div>
// //                                     <img
// //                                         className="h-8 w-auto"
// //                                         src="https://tailwindui.com/img/logos/workflow-mark-blue-600.svg" // Placeholder logo
// //                                         alt="ETHIO-BROKER-M4S Logo"
// //                                     />
// //                                 </div>
// //                                 <div className="-mr-2">
// //                                     <Popover.Button className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
// //                                         <span className="sr-only">Close menu</span>
// //                                         <XMarkIcon className="h-6 w-6" aria-hidden="true" />
// //                                     </Popover.Button>
// //                                 </div>
// //                             </div>
// //                             <div className="mt-6">
// //                                 <nav className="grid gap-y-8">
// //                                     <Link
// //                                         to="/"
// //                                         className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
// //                                     >
// //                                         <span className="ml-3 text-base font-medium text-gray-900">Home</span>
// //                                     </Link>
// //                                     {isAuthenticated && (
// //                                         <>
// //                                             <Link
// //                                                 to="/dashboard"
// //                                                 className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
// //                                             >
// //                                                 <span className="ml-3 text-base font-medium text-gray-900">Dashboard</span>
// //                                             </Link>
// //                                             <Link
// //                                                 to="/profile"
// //                                                 className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
// //                                             >
// //                                                 <span className="ml-3 text-base font-medium text-gray-900">Profile</span>
// //                                             </Link>
// //                                             {/* Add more authenticated links for mobile */}
// //                                             <Link
// //                                                 to="/settings"
// //                                                 className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
// //                                             >
// //                                                 <span className="ml-3 text-base font-medium text-gray-900">Settings</span>
// //                                             </Link>
// //                                         </>
// //                                     )}
// //                                 </nav>
// //                             </div>
// //                         </div>
// //                         <div className="space-y-6 py-6 px-5">
// //                             {!isAuthenticated ? (
// //                                 <div>
// //                                     <Link
// //                                         to="/register"
// //                                         className="flex w-full items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 transition duration-150 ease-in-out"
// //                                     >
// //                                         Sign Up
// //                                     </Link>
// //                                     <p className="mt-6 text-center text-base font-medium text-gray-500">
// //                                         Existing customer?{' '}
// //                                         <Link to="/login" className="text-blue-600 hover:text-blue-500 transition duration-150 ease-in-out">
// //                                             Sign In
// //                                         </Link>
// //                                     </p>
// //                                 </div>
// //                             ) : (
// //                                 <div>
// //                                     <button
// //                                         onClick={handleLogout}
// //                                         className="flex w-full items-center justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-red-700 transition duration-150 ease-in-out"
// //                                     >
// //                                         Sign Out
// //                                     </button>
// //                                 </div>
// //                             )}
// //                         </div>
// //                     </div>
// //                 </Popover.Panel>
// //             </Transition>
// //         </Popover>
// //     );
// // };

// // export default Navbar;
// // src/components/Common/Navbar.jsx
// import React, { Fragment } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { Popover, Transition, Menu } from '@headlessui/react';
// import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

// function classNames(...classes) {
//     return classes.filter(Boolean).join(' ')
// }

// const Navbar = () => {
//     const { isAuthenticated, user, logout } = useAuth();
//     const navigate = useNavigate();

//     const handleLogout = async () => {
//         await logout();
//         navigate('/');
//     };

//     return (
//         <Popover className="relative bg-white shadow-md">
//             <div className="mx-auto max-w-7xl px-4 sm:px-6">
//                 <div className="flex items-center justify-between py-4 md:justify-start md:space-x-10">
//                     {/* Logo */}
//                     <div className="flex justify-start lg:w-0 lg:flex-1">
//                         <Link to="/">
//                             <span className="sr-only">ETHIO-BROKER-M4S</span>
//                             <div className="flex items-center">
//                                 <img
//                                     className="h-8 w-auto sm:h-10"
//                                     src="/logo.png" // Replace with your logo
//                                     alt="ETHIO-BROKER-M4S Logo"
//                                 />
//                                 <span className="ml-2 text-xl font-bold text-gray-900">
//                                     ETHIO-BROKER
//                                 </span>
//                             </div>
//                         </Link>
//                     </div>

//                     {/* Mobile menu button */}
//                     <div className="-mr-2 -my-2 md:hidden">
//                         <Popover.Button className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
//                             <span className="sr-only">Open menu</span>
//                             <Bars3Icon className="h-6 w-6" aria-hidden="true" />
//                         </Popover.Button>
//                     </div>

//                     {/* Navigation Links - Desktop */}
//                     <Popover.Group as="nav" className="hidden space-x-10 md:flex">
//                         <Link 
//                             to="/" 
//                             className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
//                         >
//                             Home
//                         </Link>
                        
//                         {isAuthenticated && (
//                             <>
//                                 {/* Show appropriate dashboard link based on role */}
//                                 {user?.role === 'admin' && (
//                                     <Link 
//                                         to="/admin/dashboard" 
//                                         className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
//                                     >
//                                         Dashboard
//                                     </Link>
//                                 )}
//                                 {user?.role === 'broker' && (
//                                     <Link 
//                                         to="/broker/dashboard" 
//                                         className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
//                                     >
//                                         Dashboard
//                                     </Link>
//                                 )}
//                                 {user?.role === 'client' && (
//                                     <Link 
//                                         to="/client/dashboard" 
//                                         className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
//                                     >
//                                         Dashboard
//                                     </Link>
//                                 )}
                                
//                                 <Link 
//                                     to="/profile" 
//                                     className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
//                                 >
//                                     Profile
//                                 </Link>
//                             </>
//                         )}
//                     </Popover.Group>

//                     {/* Auth Section - Desktop */}
//                     <div className="hidden items-center justify-end md:flex md:flex-1 lg:w-0">
//                         {!isAuthenticated ? (
//                             <>
//                                 <Link
//                                     to="/login"
//                                     className="whitespace-nowrap text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
//                                 >
//                                     Sign In
//                                 </Link>
//                                 <Link
//                                     to="/register"
//                                     className="ml-8 inline-flex items-center justify-center whitespace-nowrap rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 transition duration-150 ease-in-out"
//                                 >
//                                     Sign Up
//                                 </Link>
//                             </>
//                         ) : (
//                             <Menu as="div" className="relative ml-3">
//                                 <div>
//                                     <Menu.Button className="flex max-w-xs items-center rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
//                                         <span className="sr-only">Open user menu</span>
//                                         <div className="flex items-center space-x-3">
//                                             <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500">
//                                                 <span className="font-medium leading-none text-white">
//                                                     {user?.fname?.[0]?.toUpperCase() || 'U'}
//                                                 </span>
//                                             </div>
//                                             <div className="text-left">
//                                                 <p className="text-sm font-medium text-gray-700">
//                                                     {user?.fname} {user?.lname}
//                                                 </p>
//                                                 <p className="text-xs text-gray-500 capitalize">
//                                                     {user?.role}
//                                                 </p>
//                                             </div>
//                                             <ChevronDownIcon
//                                                 className="ml-1 h-5 w-5 text-gray-400"
//                                                 aria-hidden="true"
//                                             />
//                                         </div>
//                                     </Menu.Button>
//                                 </div>
//                                 <Transition
//                                     as={Fragment}
//                                     enter="transition ease-out duration-100"
//                                     enterFrom="transform opacity-0 scale-95"
//                                     enterTo="transform opacity-100 scale-100"
//                                     leave="transition ease-in duration-75"
//                                     leaveFrom="transform opacity-100 scale-100"
//                                     leaveTo="transform opacity-0 scale-95"
//                                 >
//                                     <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
//                                         <Menu.Item>
//                                             {({ active }) => (
//                                                 <Link
//                                                     to="/profile"
//                                                     className={classNames(
//                                                         active ? 'bg-gray-100' : '',
//                                                         'block px-4 py-2 text-sm text-gray-700'
//                                                     )}
//                                                 >
//                                                     Your Profile
//                                                 </Link>
//                                             )}
//                                         </Menu.Item>
                                        
//                                         {/* Show appropriate dashboard link in dropdown */}
//                                         <Menu.Item>
//                                             {({ active }) => (
//                                                 <Link
//                                                     to={
//                                                         user?.role === 'admin' ? '/admin/dashboard' :
//                                                         user?.role === 'broker' ? '/broker/dashboard' :
//                                                         '/client/dashboard'
//                                                     }
//                                                     className={classNames(
//                                                         active ? 'bg-gray-100' : '',
//                                                         'block px-4 py-2 text-sm text-gray-700'
//                                                     )}
//                                                 >
//                                                     Dashboard
//                                                 </Link>
//                                             )}
//                                         </Menu.Item>

//                                         <Menu.Item>
//                                             {({ active }) => (
//                                                 <button
//                                                     onClick={handleLogout}
//                                                     className={classNames(
//                                                         active ? 'bg-gray-100' : '',
//                                                         'block w-full text-left px-4 py-2 text-sm text-gray-700'
//                                                     )}
//                                                 >
//                                                     Sign out
//                                                 </button>
//                                             )}
//                                         </Menu.Item>
//                                     </Menu.Items>
//                                 </Transition>
//                             </Menu>
//                         )}
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile menu */}
//             <Transition
//                 as={Fragment}
//                 enter="duration-200 ease-out"
//                 enterFrom="opacity-0 scale-95"
//                 enterTo="opacity-100 scale-100"
//                 leave="duration-100 ease-in"
//                 leaveFrom="opacity-100 scale-100"
//                 leaveTo="opacity-0 scale-95"
//             >
//                 <Popover.Panel focus className="absolute inset-x-0 top-0 origin-top-right transform p-2 transition md:hidden">
//                     <div className="divide-y-2 divide-gray-50 rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5">
//                         <div className="px-5 pt-5 pb-6">
//                             <div className="flex items-center justify-between">
//                                 <div className="flex items-center">
//                                     <img
//                                         className="h-8 w-auto"
//                                         src="/logo.png" // Replace with your logo
//                                         alt="ETHIO-BROKER-M4S Logo"
//                                     />
//                                     <span className="ml-2 text-lg font-bold text-gray-900">
//                                         ETHIO-BROKER
//                                     </span>
//                                 </div>
//                                 <div className="-mr-2">
//                                     <Popover.Button className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
//                                         <span className="sr-only">Close menu</span>
//                                         <XMarkIcon className="h-6 w-6" aria-hidden="true" />
//                                     </Popover.Button>
//                                 </div>
//                             </div>
//                             <div className="mt-6">
//                                 <nav className="grid gap-y-8">
//                                     <Link
//                                         to="/"
//                                         className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
//                                     >
//                                         <span className="ml-3 text-base font-medium text-gray-900">Home</span>
//                                     </Link>
                                    
//                                     {isAuthenticated && (
//                                         <>
//                                             {/* Show appropriate dashboard link based on role */}
//                                             {user?.role === 'admin' && (
//                                                 <Link
//                                                     to="/admin/dashboard"
//                                                     className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
//                                                 >
//                                                     <span className="ml-3 text-base font-medium text-gray-900">Dashboard</span>
//                                                 </Link>
//                                             )}
//                                             {user?.role === 'broker' && (
//                                                 <Link
//                                                     to="/broker/dashboard"
//                                                     className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
//                                                 >
//                                                     <span className="ml-3 text-base font-medium text-gray-900">Dashboard</span>
//                                                 </Link>
//                                             )}
//                                             {user?.role === 'client' && (
//                                                 <Link
//                                                     to="/client/dashboard"
//                                                     className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
//                                                 >
//                                                     <span className="ml-3 text-base font-medium text-gray-900">Dashboard</span>
//                                                 </Link>
//                                             )}
                                            
//                                             <Link
//                                                 to="/profile"
//                                                 className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
//                                             >
//                                                 <span className="ml-3 text-base font-medium text-gray-900">Profile</span>
//                                             </Link>
//                                         </>
//                                     )}
//                                 </nav>
//                             </div>
//                         </div>
                        
//                         <div className="space-y-6 py-6 px-5">
//                             {!isAuthenticated ? (
//                                 <div>
//                                     <Link
//                                         to="/register"
//                                         className="flex w-full items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 transition duration-150 ease-in-out"
//                                     >
//                                         Sign Up
//                                     </Link>
//                                     <p className="mt-6 text-center text-base font-medium text-gray-500">
//                                         Existing customer?{' '}
//                                         <Link to="/login" className="text-blue-600 hover:text-blue-500 transition duration-150 ease-in-out">
//                                             Sign In
//                                         </Link>
//                                     </p>
//                                 </div>
//                             ) : (
//                                 <div className="space-y-3">
//                                     <div className="flex items-center space-x-3">
//                                         <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500">
//                                             <span className="font-medium leading-none text-white">
//                                                 {user?.fname?.[0]?.toUpperCase() || 'U'}
//                                             </span>
//                                         </div>
//                                         <div>
//                                             <p className="text-sm font-medium text-gray-900">
//                                                 {user?.fname} {user?.lname}
//                                             </p>
//                                             <p className="text-xs text-gray-500 capitalize">
//                                                 {user?.role}
//                                             </p>
//                                         </div>
//                                     </div>
//                                     <button
//                                         onClick={handleLogout}
//                                         className="flex w-full items-center justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-red-700 transition duration-150 ease-in-out"
//                                     >
//                                         Sign Out
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </Popover.Panel>
//             </Transition>
//         </Popover>
//     );
// };

// export default Navbar;

// src/components/Common/Navbar.jsx
import React, { Fragment } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Popover, Transition, Menu } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <Popover className="relative bg-white shadow-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="flex items-center justify-between py-4 md:justify-start md:space-x-10">
                    {/* Logo Section */}
                    <div className="flex justify-start lg:w-0 lg:flex-1">
                        <Link to="/" className="flex items-center space-x-3">
                            <img
                                className="h-10 w-auto"
                                src="/ETHIO.png"
                                alt="ETHIO-BROKER-M4S Logo"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-gray-900">
                                    ETHIO-BROKER
                                </span>
                                <span className="text-xs text-gray-500">M4S</span>
                            </div>
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 -my-2 md:hidden">
                        <Popover.Button className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
                            <span className="sr-only">Open menu</span>
                            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                        </Popover.Button>
                    </div>

                    {/* Navigation Links - Desktop */}
                    <Popover.Group as="nav" className="hidden space-x-10 md:flex">
                        <Link 
                            to="/" 
                            className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
                        >
                            Home
                        </Link>
                        
                        {isAuthenticated && (
                            <>
                                {/* Show appropriate dashboard link based on role */}
                                {user?.role === 'admin' && (
                                    <Link 
                                        to="/admin/dashboard" 
                                        className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
                                    >
                                        Dashboard
                                    </Link>
                                )}
                                {user?.role === 'broker' && (
                                    <Link 
                                        to="/broker/dashboard" 
                                        className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
                                    >
                                        Dashboard
                                    </Link>
                                )}
                                {user?.role === 'client' && (
                                    <Link 
                                        to="/client/dashboard" 
                                        className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
                                    >
                                        Dashboard
                                    </Link>
                                )}
                                
                                <Link 
                                    to="/profile" 
                                    className="text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
                                >
                                    Profile
                                </Link>
                            </>
                        )}
                    </Popover.Group>

                    {/* Auth Section - Desktop */}
                    <div className="hidden items-center justify-end md:flex md:flex-1 lg:w-0">
                        {!isAuthenticated ? (
                            <>
                                <Link
                                    to="/login"
                                    className="whitespace-nowrap text-base font-medium text-gray-500 hover:text-gray-900 transition duration-150 ease-in-out"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="ml-8 inline-flex items-center justify-center whitespace-nowrap rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 transition duration-150 ease-in-out"
                                >
                                    Sign Up
                                </Link>
                            </>
                        ) : (
                            <Menu as="div" className="relative ml-3">
                                <div>
                                    <Menu.Button className="flex max-w-xs items-center rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                                        <span className="sr-only">Open user menu</span>
                                        <div className="flex items-center space-x-3">
                                            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500">
                                                <span className="font-medium leading-none text-white">
                                                    {user?.fname?.[0]?.toUpperCase() || 'U'}
                                                </span>
                                            </div>
                                            <div className="text-left">
                                                <p className="text-sm font-medium text-gray-700">
                                                    {user?.fname} {user?.lname}
                                                </p>
                                                <p className="text-xs text-gray-500 capitalize">
                                                    {user?.role}
                                                </p>
                                            </div>
                                            <ChevronDownIcon
                                                className="ml-1 h-5 w-5 text-gray-400"
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </Menu.Button>
                                </div>
                                <Transition
                                    as={Fragment}
                                    enter="transition ease-out duration-100"
                                    enterFrom="transform opacity-0 scale-95"
                                    enterTo="transform opacity-100 scale-100"
                                    leave="transition ease-in duration-75"
                                    leaveFrom="transform opacity-100 scale-100"
                                    leaveTo="transform opacity-0 scale-95"
                                >
                                    <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                        <Menu.Item>
                                            {({ active }) => (
                                                <Link
                                                    to="/profile"
                                                    className={classNames(
                                                        active ? 'bg-gray-100' : '',
                                                        'block px-4 py-2 text-sm text-gray-700'
                                                    )}
                                                >
                                                    Your Profile
                                                </Link>
                                            )}
                                        </Menu.Item>
                                        
                                        {/* Show appropriate dashboard link in dropdown */}
                                        <Menu.Item>
                                            {({ active }) => (
                                                <Link
                                                    to={
                                                        user?.role === 'admin' ? '/admin/dashboard' :
                                                        user?.role === 'broker' ? '/broker/dashboard' :
                                                        '/client/dashboard'
                                                    }
                                                    className={classNames(
                                                        active ? 'bg-gray-100' : '',
                                                        'block px-4 py-2 text-sm text-gray-700'
                                                    )}
                                                >
                                                    Dashboard
                                                </Link>
                                            )}
                                        </Menu.Item>

                                        <Menu.Item>
                                            {({ active }) => (
                                                <button
                                                    onClick={handleLogout}
                                                    className={classNames(
                                                        active ? 'bg-gray-100' : '',
                                                        'block w-full text-left px-4 py-2 text-sm text-gray-700'
                                                    )}
                                                >
                                                    Sign out
                                                </button>
                                            )}
                                        </Menu.Item>
                                    </Menu.Items>
                                </Transition>
                            </Menu>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <Transition
                as={Fragment}
                enter="duration-200 ease-out"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="duration-100 ease-in"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
            >
                <Popover.Panel focus className="absolute inset-x-0 top-0 origin-top-right transform p-2 transition md:hidden">
                    <div className="divide-y-2 divide-gray-50 rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5">
                        <div className="px-5 pt-5 pb-6">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <img
                                        className="h-8 w-auto"
                                        src="/ETHIO.png"
                                        alt="ETHIO-BROKER-M4S Logo"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                        }}
                                    />
                                    <div>
                                        <span className="text-lg font-bold text-gray-900">ETHIO-BROKER</span>
                                        <span className="block text-xs text-gray-500">M4S</span>
                                    </div>
                                </div>
                                <div className="-mr-2">
                                    <Popover.Button className="relative inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500">
                                        <span className="sr-only">Close menu</span>
                                        <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                                    </Popover.Button>
                                </div>
                            </div>
                            <div className="mt-6">
                                <nav className="grid gap-y-8">
                                    <Link
                                        to="/"
                                        className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
                                    >
                                        <span className="ml-3 text-base font-medium text-gray-900">Home</span>
                                    </Link>
                                    
                                    {isAuthenticated && (
                                        <>
                                            {/* Show appropriate dashboard link based on role */}
                                            {user?.role === 'admin' && (
                                                <Link
                                                    to="/admin/dashboard"
                                                    className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
                                                >
                                                    <span className="ml-3 text-base font-medium text-gray-900">Dashboard</span>
                                                </Link>
                                            )}
                                            {user?.role === 'broker' && (
                                                <Link
                                                    to="/broker/dashboard"
                                                    className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
                                                >
                                                    <span className="ml-3 text-base font-medium text-gray-900">Dashboard</span>
                                                </Link>
                                            )}
                                            {user?.role === 'client' && (
                                                <Link
                                                    to="/client/dashboard"
                                                    className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
                                                >
                                                    <span className="ml-3 text-base font-medium text-gray-900">Dashboard</span>
                                                </Link>
                                            )}
                                            
                                            <Link
                                                to="/profile"
                                                className="-m-3 flex items-center rounded-md p-3 hover:bg-gray-50 transition duration-150 ease-in-out"
                                            >
                                                <span className="ml-3 text-base font-medium text-gray-900">Profile</span>
                                            </Link>
                                        </>
                                    )}
                                </nav>
                            </div>
                        </div>
                        
                        <div className="space-y-6 py-6 px-5">
                            {!isAuthenticated ? (
                                <div>
                                    <Link
                                        to="/register"
                                        className="flex w-full items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-blue-700 transition duration-150 ease-in-out"
                                    >
                                        Sign Up
                                    </Link>
                                    <p className="mt-6 text-center text-base font-medium text-gray-500">
                                        Existing customer?{' '}
                                        <Link to="/login" className="text-blue-600 hover:text-blue-500 transition duration-150 ease-in-out">
                                            Sign In
                                        </Link>
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500">
                                            <span className="font-medium leading-none text-white">
                                                {user?.fname?.[0]?.toUpperCase() || 'U'}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">
                                                {user?.fname} {user?.lname}
                                            </p>
                                            <p className="text-xs text-gray-500 capitalize">
                                                {user?.role}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="flex w-full items-center justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-red-700 transition duration-150 ease-in-out"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </Popover.Panel>
            </Transition>
        </Popover>
    );
};

export default Navbar;