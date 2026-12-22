import React, { useState } from 'react'
import { CountButtons, PrimaryButtons, BackButtons } from '../../../Components/Buttons'
import { ShorpCards } from '../../../Components/Cards'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAdd, faMinus, faXmark, faArrowRight,faMagnifyingGlass, faUser } from '@fortawesome/free-solid-svg-icons'
import img from '../../../assets/products/MechanicalWatch.jpg'
import { Link } from 'react-router-dom'

function Cart():React.JSX.Element{
  const [count, setCount] = useState<number>(1)
  return (
    <main className='background-image w-full h-dvh max-[1023px]:h-screen flex flex-col justify-evenly items-center overflow-y-scroll scrollbar-none'>

      <nav className='flex justify-between items-center w-full py-2 px-4 sticky top-0 z-20'>
        <BackButtons />
        <ul className="flex flex-row space-x-7 font-semibold w-auto text-xl backdrop-blur-xs py-3 px-4 rounded-full">
          <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><FontAwesomeIcon icon={faMagnifyingGlass} /></li>
          <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><FontAwesomeIcon icon={faUser} /></li>
        </ul>
      </nav>

      <section className='grid grid-cols-2 max-[1023px]:grid-cols-1 w-3/4 max-[1023px]:w-full py-4'>

        <div className='flex flex-col justify-center items-center w-full px-4 gap-4'>

          <div className='w-full flex flex-col justify-center items-start'>
            <p className='text-3xl font-bold'>Your Cart</p>
            <p>2 items</p>
          </div>
          <div className='w-full h-[60dvh] bg-chronova-bg rounded-sm px-1 flex flex-col gap-y-4 overflow-y-scroll scrollbar-thin scrollbar-thumb-chronova-bg-elevated scrollbar-gutter-both scrollbar-track-none scroll-p-sm border border-chronova-bg-elevated'>

            <ShorpCards 
              img={img}
              name='Chronova Mechanical Watch'
              price={56834}
              ratings='4.9 (2.1K Reviews)'
              element={
                <div className='flex flex-col justify-end items-end gap-4'>
                  <button><FontAwesomeIcon icon={faXmark} /></button>
                  <div className='flex flex-row justify-center items-center gap-4'>
                    <CountButtons func={():void=>{setCount((e):number=> e <= 1 ? e : e-1)}} icon={faMinus} />
                    <label htmlFor="button">{count}</label>
                    <CountButtons func={():void=>{setCount((e):number=>e+1)}} icon={faAdd} />
                  </div>
                </div>
              }
            />

          </div>

          <div className='w-full h-[15dvh] bg-chronova-bg rounded-sm border border-chronova-bg-elevated flex flex-col justify-evenly items-center p-4'>
            <p className='text-lg font-bold w-full text-start'>Promo Code</p>
            <form className='flex flex-row w-full justify-between items-center'>
              <input type="text" className='bg-chronova-bg-elevated w-4/5 max-[1023px]:w-2/3 px-4 py-2 rounded-2xl border border-chronova-border focus:outline-0' />
              <button type='submit' className='border border-chronova-gold px-5 py-2 rounded-full font-bold hover:-translate-y-2 hover:bg-chronova-gold hover:text-chronova-bg-elevated transition-all'>Apply</button>
            </form>
          </div>

        </div>


        <div className='h-full w-full flex justify-center items-center p-4'>

              <div className='h-6/6 w-full bg-chronova-bg rounded-sm border border-chronova-bg-elevated flex flex-col justify-start items-start p-8'>
                <div className='w-full border-b border-chronova-bg-elevated'>
                  <p className='text-2xl font-bold'>Order Summary</p>
                </div>

                <div className='w-full p-4 space-y-4 border-b border-chronova-bg-elevated'>
                  <span className='w-3/4 max-[1023px]:w-full flex flex-row justify-between items-center '>
                    <span className='font-bold'>Sub total:</span>
                    <span>45724 <span className='text-xs'>Ksh</span></span>
                  </span>
                  <span className='w-3/4 max-[1023px]:w-full flex flex-row justify-between items-center '>
                    <span className='font-bold'>Shiping:</span>
                    <span>724 <span className='text-xs'>Ksh</span></span>
                  </span>
                </div>

                <div className='w-full p-4 border-b border-chronova-bg-elevated'>
                  <span className='w-3/4 max-[1023px]:w-full py-8 flex flex-row justify-between items-center '>
                    <span className='font-bold text-2xl'>Total:</span>
                    <span className='text-3xl'>45724 <span className='text-xs'>Ksh</span></span>
                  </span>
                </div>

                <div className='py-8 px-4 flex flex-col justify-evenly items-center h-2/6 max-[1023px]:gap-4 w-full'>
                  <PrimaryButtons type='button' text='Checkout' icon={faArrowRight} func={()=>null} />
                  <Link to='/collection'>Continue Shoping</Link>
                </div>
              </div>

        </div>


      </section> 

    </main>
  )
}

export default Cart