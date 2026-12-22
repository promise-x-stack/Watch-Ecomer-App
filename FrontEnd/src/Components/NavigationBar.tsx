import React, { useState, useRef } from 'react'
import { useMediaQuery } from 'react-responsive';
import gsap from 'gsap';
import { useGSAP,} from '@gsap/react'
import {Link} from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faMagnifyingGlass, faBarsStaggered } from '@fortawesome/free-solid-svg-icons';
import img from '../assets/logos/Luxurious_Golden_Geometric_Crown_Emblem.png';
gsap.registerPlugin(useGSAP);

function DescktopNav():React.JSX.Element{
    return(
        <nav className="fixed top-0 left-0 w-full z-50">
          <div className="flex justify-evenly items-center h-14 w-full px-1.5 py-2">

            <div className="flex items-center space-x-1">
              <img src={img} alt="Logo" className="w-20 h-20" />
              <h1 className="text-2xl font-bold">Chronova</h1>
            </div>

            <div>
              <ul className="flex flex-row space-x-7 font-semibold w-full">
                <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/">Home</Link></li>
                <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/shop/cart">Shop</Link></li>
                <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/collection">Collections</Link></li>
                <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/portfolio">About</Link></li>
                <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            <div>
              <ul className="flex flex-row space-x-7 font-semibold w-full">
                <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><Link to={'/'}><FontAwesomeIcon icon={faMagnifyingGlass} /></Link></li>
                <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><Link to={'/'}><FontAwesomeIcon icon={faUser} /></Link></li>
              </ul>
            </div>

          </div>
        </nav>
    )
}

function MobileNav():React.JSX.Element{
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (isOpen) {
            gsap.to(".nav-menu", {
            x: "0%", 
            duration: 0.8,
            ease: "power2.inOut",
            });
        } else {
            gsap.to(".nav-menu", {
            x: "-100%",
            duration: 0.8,
            ease: "power2.inOut",
            });
        }
    }, { dependencies: [isOpen], scope: containerRef });

    return(
        <nav ref={containerRef}>
            <div className="flex flex-row justify-between items-center space-x-1 px-4 fixed top-0 left-0 w-full z-49">
              <img src={img} alt="Logo" className="w-20 h-20" />
              <button className="focus:outline-none text-xl" onClick={()=>setIsOpen((e)=>e ? false : true)}>
                <FontAwesomeIcon icon={faBarsStaggered} />
              </button>
            </div>
            <div className="nav-menu flex flex-col justify-start items-center fixed h-full w-4/5 bg-center bg-chronova-bg-elevated top-0 z-50">
                <div className='flex justify-start items-center h-1/5 w-3/4'>
                    <ul className="flex flex-row space-x-7 font-semibold w-auto text-xl">
                        <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><Link to={'/'}><FontAwesomeIcon icon={faMagnifyingGlass} /></Link></li>
                        <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><Link to={'/'}><FontAwesomeIcon icon={faUser} /></Link></li>
                    </ul>
                </div>
                <div className="flex flex-col items-center justify-center w-3/4 space-y-10">
                    <ul className="flex flex-col space-x-7 gap-y-2 font-semibold w-full text-section space-y-6">
                        <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/">Home</Link></li>
                        <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/shop/cart">Shop</Link></li>
                        <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/collection">Collections</Link></li>
                        <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/portfolio">About</Link></li>
                        <li className='hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

function NavigationBar():React.JSX.Element{
    const isDesktop = useMediaQuery({ query: '(min-width: 1024px)' });
    const isMobile = useMediaQuery({ query: '(max-width: 1023px)' });
  return (
    <>
    { isDesktop && <DescktopNav /> }
    { isMobile && <MobileNav /> }
    </>
 
  )
}

export default NavigationBar