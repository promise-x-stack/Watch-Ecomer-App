import React from 'react'
import { Link } from 'react-router-dom'
import img from '../assets/logos/Luxurious_Golden_Geometric_Crown_Emblem.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass, faShoppingCart, faUser } from '@fortawesome/free-solid-svg-icons'

function Footer():React.JSX.Element{
  return (
        <footer className='h-[50dvh] grid grid-cols-3 gap-3 p-4 max-[1023px]:grid-cols-1 max-[1023px]:h-auto max-[1023px]:gap-10 overflow-hidden'>

          <div className="flex flex-col justify-center items-center space-x-1">
            <div className='flex flex-row gap-2 justify-start items-center w-full'>
              <img src={img} alt="Logo" className="w-20 h-20" />
              <h1 className="text-2xl font-bold">Chronova</h1>
            </div>
              
            <div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Voluptate nobis pariatur tempore sit recusandae, odit 
                voluptates, inventore animi consequuntur corrupti sapiente 
                eius ea fugit distinctio alias voluptatem commodi explicabo incidunt.
              </p>
            </div>
          </div>

          <div className='flex justify-center items-center w-full h-full'>
            <ul className="flex flex-col justify-center items-center space-y-2 font-bold w-full h-full text-3xl max-[1023px]:items-start">
              <li className='w-2/5 hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/">Home</Link></li>
              <li className='w-2/5 hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/shop/cart">Shop</Link></li>
              <li className='w-2/5 hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/collection">Collections</Link></li>
              <li className='w-2/5 hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/portfolio">About</Link></li>
              <li className='w-2/5 hover:text-chronova-gold-hover after:content-[""] after:block after:w-0 after:h-1 after:bg-chronova-gold after:transition-all hover:after:w-full hover:transition-all hover:-translate-y-0.5'><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className='flex flex-col justify-center items-center w-full h-full gap-10'>
            <ul className="flex flex-row space-x-7 font-semibold w-full text-2xl">
              <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'>
                 <span className='border p-4 rounded-full bg-chronova-gold hover:bg-chronova-gold-hover transition-colors text-chronova-bg'>
                  <FontAwesomeIcon icon={faMagnifyingGlass} />
                 </span>
              </li>
              <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'>
                 <span className='border p-4 rounded-full bg-chronova-gold hover:bg-chronova-gold-hover transition-colors text-chronova-bg'>
                  <FontAwesomeIcon icon={faShoppingCart} />
                 </span>
              </li>
              <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'>
                 <span className='border p-4 rounded-full bg-chronova-gold hover:bg-chronova-gold-hover transition-colors text-chronova-bg'>
                  <FontAwesomeIcon icon={faUser} />
                 </span>
              </li>
            </ul>
            <p className='w-full'>
              Lorem ipsum dolor sit amet consectetur 
              adipisicing elit. Mollitia ducimus 
            </p>
          </div>

        </footer>
  )
}

export default Footer