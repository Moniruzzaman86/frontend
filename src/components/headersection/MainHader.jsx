import gsap from 'gsap'
import React, { useEffect, useRef, useState } from 'react'
import { FaRegUserCircle } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { ReactIcons } from '../../assets/lib/ReactIcons'
import { useAuthContext } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { CiUser } from "react-icons/ci";
import { PiHeartStraightFill } from "react-icons/pi";
import { IoMdNotifications } from "react-icons/io";
import { MdOutlinePhone } from "react-icons/md";
import { IoLogOutOutline } from "react-icons/io5";
import { BiShoppingBag } from "react-icons/bi";
import { IMAGE_URL } from '../../assets/api/Api'

export function Logo() {
    return (
        <Link className='flex' to={'/'}>
            <img
                className='w-24 sm:w-24 md:w-28 xl:w-32'
                src='/svg/logo.svg'
                alt='logo'
                loading='lazy'
                decoding='async'
            />
        </Link>
    )
}

function SearchForm() {
    const { IoSearch } = ReactIcons
    const [formValue, setFormValue] = useState('')
    const navigate = useNavigate()
    const handleFormValueChange = (e) => {
        setFormValue(e.target.value)
    }

    const onSearchSubmit = (e) => {
        e.preventDefault()
        // Redirect to search results page
        console.log('Search for:', formValue)

        navigate(`/category?search=${formValue}`)

    }
    
    return (
        <form onSubmit={onSearchSubmit} className='flex flex-col flex-wrap lg:min-w-[400px] lg:max-w-[500px] lg:w-[500px] xl:min-w-[650px] xl:max-w-[650px] xl:w-[650px] relative'>
            <div className='flex flex-row flex-wrap items-center w-full'>
                <input
                    className='text-sm xl:text-base font-medium text-[#6A737B] placeholder:text-[#6A737B] placeholder:text-xs placeholder:xl:text-base placeholder:font-normal placeholder:sm:font-medium ps-4 sm:ps-5 lg:pe-8 xl:pe-10 py-2.5 md:py-3.5 lg:py-3 rounded-l-full rounded-tr-full outline-none border-2 border-red-500 w-full'
                    type='search'
                    name='search'
                    placeholder='Search Products, Brands and more...'
                    value={formValue}
                    onChange={handleFormValueChange}
                    required
                />
                <button className='absolute top-[28%] right-2' type='submit'>
                    <IoSearch className='text-red-500 text-2xl lg:text-2xl xl:text-3xl' />
                </button>
            </div>
        </form>
    )
}

const LoginInOut = () => {
    const [isLoading, setIsLoading] = useState(true);
    const { user, logout } = useAuthContext();
    const [userMenu, setUserMenu] = useState(false);

    const handleUserMenuShow = () => {
        setUserMenu(true);
    }
    const handleUserMenuHide = () => {
        setUserMenu(false);
    }

    const handleOnHoverMenu = () => {
        setUserMenu(true);
    }

    const handleOnHoverOutMenu = () => {
        setUserMenu(false);
    }

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false)
        }, 1000)
    }, [user])

    if (user) {
        return (
            <>
                <button
                    className='w-[170px] p-2.5 sm:p-3 lg:px-2 lg:py-2.5 flex flex-row flex-wrap items-center gap-x-3 rounded transition-all duration-500 hover:bg-[#CBD5E1] hover:underline decoration-red-500 whitespace-nowrap'
                    type='button'
                    onMouseOver={handleUserMenuShow}
                    onMouseOut={handleUserMenuHide}
                >
                    <div className='w-8 h-8 rounded-full overflow-hidden'>
                        {user?.avatar ? (
                            <img src={`${IMAGE_URL}${user?.avatar}`} alt={user.user_name} />
                        ) : (
                            <FaRegUserCircle className='text-red-500 text-2xl sm:text-[28px]' />
                        )}
                    </div>

                    <span className='hidden lg:block text-red-500 text-xs xl:text-sm font-bold'>
                        Hello {user?.user_name}
                    </span>
                </button>
                {userMenu && <div className='absolute z-[9999] top-[60px] right-[-66px] bg-white w-[250px] px-5 py-5 rounded shadow-lg' onMouseOver={handleOnHoverMenu} onMouseOut={handleOnHoverOutMenu}>
                    <ul className='flex flex-col flex-wrap gap-y-3.5 w-full'>
                        <Link className='flex flex-row flex-wrap justify-between items-center border-b border-red-500 pb-1' to={"/account/user-information"}>
                            <span className='text-black/80 text-sm font-semibold hover:text-red-500 hover:underline hover:decoration-red-500 transition-all duration-300'>My Profile</span>
                            <CiUser className='text-xl text-red-600' />
                        </Link>
                        <Link className='flex flex-row flex-wrap justify-between items-center border-b border-red-500 pb-1' to={"/account/my-orders"}>
                            <span className='text-black/80 text-sm font-semibold hover:text-red-500 hover:underline hover:decoration-red-500 transition-all duration-300'>My Orders</span>
                            <BiShoppingBag className='text-red-500 text-xl' />
                        </Link>
                        <Link className='flex flex-row flex-wrap justify-between items-center border-b border-red-500 pb-1' to={"/account/my-wishlist"}>
                            <sapn className='text-black/80 text-sm font-semibold hover:text-red-500 hover:underline hover:decoration-red-500 transition-all duration-300'>Wishlist</sapn>
                            <PiHeartStraightFill className='text-red-500 text-xl' />
                        </Link>
                        <Link className='flex flex-row flex-wrap justify-between items-center border-b border-red-500 pb-1' to={"/account/notifications"}>
                            <span className='text-black/80 text-sm font-semibold hover:text-red-500 hover:underline hover:decoration-red-500 transition-all duration-300'>All Notifications</span>
                            <IoMdNotifications className='text-red-500 text-xl' />
                        </Link>
                        <Link className='flex flex-row flex-wrap justify-between items-center border-b border-red-500 pb-1' to={"/contact-us"}>
                            <span className='text-black/80 text-sm font-semibold hover:text-red-500 hover:underline hover:decoration-red-500 transition-all duration-300'>Contact us</span>
                            <MdOutlinePhone className='text-red-500 text-xl' />
                        </Link>
                        <Link className='flex flex-row flex-wrap justify-between items-center border-b border-red-500 pb-1' to={"/"} onClick={() => logout()}>
                            <span className='text-black/80 text-sm font-semibold hover:text-red-500 hover:underline hover:decoration-red-500 transition-all duration-300'>Logout</span>
                            <IoLogOutOutline className='text-red-500 text-xl' />
                        </Link>
                    </ul>
                </div>}
            </>
        );
    }

    return (
        <Link
            className='w-[170px] p-2.5 sm:p-3 lg:px-2 lg:py-2.5 flex flex-row flex-wrap items-center gap-x-3 rounded transition-all duration-500 hover:bg-[#CBD5E1] hover:underline decoration-red-500'
            to={'/user/login'}
        >
            <FaRegUserCircle className='text-red-500 text-2xl sm:text-[28px]' />
            <span className={`whitespace-nowrap hidden lg:block text-red-500 text-xs xl:text-sm font-bold opacity-0 delay-1000 ${isLoading ? 'opacity-0' : '!opacity-100'}`}>
                Login | Account
            </span>
        </Link>
    )
}

function SideBar() {
    const { totalItems } = useCart()
    const { MdOutlineShoppingCart, RiShoppingBagFill, FaRegUserCircle } = ReactIcons

    return (
        <>
            <div className='hidden lg:flex flex-row flex-wrap items-center gap-x-1.5 sm:gap-x-3.5 lg:gap-x-2.5 xl:gap-x-5 relative'>
                <Link
                    className='p-2.5 sm:p-3 lg:px-2.5 lg:py-2.5 xl:px-2.5 xl:py-2 relative rounded transition-all duration-500 hover:bg-[#CBD5E1]'
                    to={'cart'}
                >
                    <MdOutlineShoppingCart className='text-red-500 text-2xl sm:text-[28px] md:text-3xl' />
                    <span className='absolute top-[-8px] sm:top-[-5px] lg:top-[-10px] right-[-2px] md:right-[-5px] text-white text-[15px] xl:text-base font-medium bg-black flex justify-center items-center w-6 md:w-[28px] h-6 md:h-[28px] rounded-full'>
                        {totalItems}
                    </span>
                </Link>
                <span className='w-[2px] h-6 md:h-[30px] bg-red-500'></span>
                <Link
                    className='p-2.5 sm:p-3 lg:px-2 lg:py-2.5 flex flex-row flex-wrap items-center gap-x-3 rounded transition-all duration-500 hover:bg-[#CBD5E1] hover:underline decoration-red-500'
                    to={'/account/my-orders'}
                >
                    <RiShoppingBagFill className='text-red-500 text-2xl md:text-3xl' />
                    <span className='hidden lg:block text-red-500 text-xs xl:text-sm font-bold'>
                        Order <br />& More
                    </span>
                </Link>
                <span className='w-[2px] h-6 md:h-[30px] bg-red-500'></span>
                <LoginInOut />
            </div>
            <Link
                className=' block lg:hidden p-2.5 sm:p-3 md:p-4 relative rounded-full transition-all duration-500 hover:bg-[#CBD5E1]'
                to={'cart'}
            >
                <MdOutlineShoppingCart className='text-red-500 text-2xl sm:text-[28px] md:text-3xl' />
                <span className='absolute top-[-8px] sm:top-[-5px] md:top-[-8px] right-[-2px] md:right-[-5px] text-white text-[15px] xl:text-base font-medium bg-black flex justify-center items-center w-6 md:w-8 h-6 md:h-8 rounded-full'>
                    {''}
                </span>
            </Link>
        </>
    )
}
function MobileMode() {
    const { FaBarsStaggered, FaXmark, IoSearch } = ReactIcons
    const [searchForm, setSearchForm] = useState(false)
    const show = useRef(null)

    const handleSearchForm = () => {
        setSearchForm(!searchForm)
    }

    const handleMenu = () => {
        const showElement = show.current
        gsap.to(showElement, { x: 0 })
    }
    const handleClose = () => {
        const showElement = show.current
        gsap.to(showElement, { x: -1000 })
    }
    return (
        <div className='flex flex-col flex-wrap py-2.5 w-full lg:hidden'>
            <div className='flex flex-col flex-wrap space-y-3 w-full'>
                <div className='flex flex-row flex-wrap justify-between items-center w-full'>
                    <div className='flex flex-row flex-wrap items-center gap-x-3 sm:gap-x-5 md:gap-x-8'>
                        <button className='flex' type='button' onClick={handleMenu}>
                            <FaBarsStaggered className='text-red-500 text-2xl sm:text-3xl' />
                        </button>
                    </div>
                    <div>
                        <Logo />
                    </div>
                    <div className='flex flex-col flex-wrap'>
                        <button type='submit' onClick={handleSearchForm}>
                            <IoSearch className='text-red-500 text-3xl lg:text-3xl' />
                        </button>
                    </div>
                </div>
                {searchForm && (
                    <div className='flex flex-col flex-wrap w-full transition-all duration-500'>
                        <SearchForm />
                    </div>
                )}
            </div>

            <div
                className='absolute top-0 left-0 right-0 w-full h-screen bg-black/90 translate-x-[-150%] transition-all duration-500 z-[9999]'
                ref={show}
            >
                <span className='absolute top-4 sm:top-6 right-4 sm:right-8 z-50' onClick={handleClose}>
                    <FaXmark className='text-white text-2xl sm:text-3xl cursor-pointer' />
                </span>
                <div className='flex flex-col flex-wrap bg-white/95 w-[80%] h-screen'></div>
            </div>
        </div>
    )
}

export default function MainHeader() {
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 50) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className='flex flex-col flex-wrap w-full'>
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
                <div className={`${isSticky ? 'block relative w-full top-0 transition-all duration-500 shadow-lg bg-[#F7F7F7] z-[9999]' : 'relative bg-[#F7F7F7]'}`}>
                    <div className='hidden lg:flex flex-row flex-wrap justify-around items-center py-3 px-2.5 h-[84px]'>
                        <Logo />
                        <SearchForm />
                        <SideBar />
                    </div>
                    <MobileMode />
                </div>
            </div>
        </div>
    );
}

