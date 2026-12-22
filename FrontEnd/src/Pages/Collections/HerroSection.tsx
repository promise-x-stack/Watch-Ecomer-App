import React from 'react'
import { ProductCards } from '../../Components/Cards'

import img from '../../assets/products/MechanicalWatch.jpg'


function HerroSection():React.JSX.Element{
  return (
    <section className='h-auto w-full flex flex-col justify-center items-start'>
        <div className='w-[60%] max-[1023px]:w-full max-[1023px]:text-center h-90 flex flex-col justify-center items-center py-8'>
            <h1 className='text-section font-bold'>Our Collection</h1>
            <p>Find the parfect watch for every moment in our collection.</p>
        </div>
        <section className='w-full h-auto bg-chronova-bg flex flex-col justify-center items-center px-4'>
            <div className="h-auto w-full sticky top-0 z-20 flex overflow-hidden overflow-x-scroll scrollbar-none py-4 translate-y-4">
                <div className='w-3/5 max-[1023px]:w-auto h-25 flex flex-row justify-center items-center gap-4'>
                    <button className='w-30 py-1.5 bg-chronova-gold rounded-full text-chronova-bg hover:-translate-y-1 transition-transform'>All</button>
                    <button className='w-30 py-1.5 rounded-full border border-chronova-muted font-bold hover:-translate-y-1 transition-transform backdrop-blur-sm'>Classic</button>
                    <button className='w-30 py-1.5 rounded-full border border-chronova-muted font-bold hover:-translate-y-1 transition-transform backdrop-blur-sm'>Classic</button>
                    <button className='w-30 py-1.5 rounded-full border border-chronova-muted font-bold hover:-translate-y-1 transition-transform backdrop-blur-sm'>Classic</button>
                    <button className='w-30 py-1.5 rounded-full border border-chronova-muted font-bold hover:-translate-y-1 transition-transform backdrop-blur-sm'>Classic</button>
                </div>
            </div>
           
            <div className='w-full h-auto flex flex-row justify-evenly items-center flex-wrap gap-y-13 py-8'>

                <ProductCards img={img} name='chronova' price={4567} />

            </div>
        </section>
    </section>
  )
}

export default HerroSection