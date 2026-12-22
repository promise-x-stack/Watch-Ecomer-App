import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCards } from '../../../Components/Cards'
import { PrimaryButtons, BackButtons, CountButtons } from '../../../Components/Buttons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar, faAdd, faMinus, faShoppingCart, faMagnifyingGlass, faUser } from '@fortawesome/free-solid-svg-icons'
import img from '../../../assets/products/1102889396319441798.jpeg'


function ProductDetails():React.JSX.Element{
    const [count, setCount] = useState<number>(1)
    return(
        <div className='w-2/3 max-[1023px]:w-[90%] h-auto flex flex-col justify-center items-start gap-4'>
            <p className='text-4xl font-bold'>Chronova Rolex Watch</p>
            <p>
                <span className='text-chronova-gold'><FontAwesomeIcon icon={faStar}/></span> 4.9 (2.1K Reviews)
            </p>
            <div className='w-full flex flex-row justify-between items-center py-4.5'>
                <p>
                    <span className='text-md'>Ksh </span> <span className='text-5xl font-bold'>23,560</span>
                </p>
                <span className='px-4 py-2 bg-chronova-gold text-chronova-bg rounded-sm font-bold'>25% OFF</span>
            </div>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Tenetur reprehenderit accusantium officiis.
            </p>
            <div className='flex flex-row justify-center items-center gap-x-2.5'>
                <p className='text-2xl font-bold'>Quantity</p>
                <div className='flex flex-row justify-center items-center gap-4'>
                    <CountButtons func={():void=>{setCount((e):number=> e <= 1 ? e : e-1)}} icon={faMinus} />
                    <label htmlFor="button">{count}</label>
                    <CountButtons func={():void=>{setCount((e):number=>e+1)}} icon={faAdd} />
                </div>
            </div>
            <div className='h-38 flex justify-center items-center'>
                <PrimaryButtons icon={faShoppingCart} text='Add to Cart' type='button' func={()=>null} />
            </div>
        </div>
    )
}

function ProductImg():React.JSX.Element{
    return(
        <>
        <div className='w-2/4 max-[1023px]:w-[90%] h-[50dvh] overflow-hidden group rounded-luxury'>
            <img src={img} alt="ProductImg" className='w-full h-full rounded-luxury object-cover group-hover:scale-110 transition-transform brightness-110' />
        </div>
        <div className="h-auto w-2/4 max-[1023px]:w-[90%] flex overflow-hidden overflow-x-scroll scrollbar-none py-4 translate-y-4">
            <div className='w-auto h-28 flex gap-x-4'>
                {/*active images Product*/}
                <button className='w-18 h-18 group overflow-hidden rounded-sm'>
                    <img src={img} alt="ProductImg" className='w-full h-full rounded-sm object-cover group-hover:scale-110 transition-transform brightness-110' />
                </button>

                {/*unacive images Products*/}
                <button className='w-18 h-18 group overflow-hidden rounded-sm'>
                    <img src={img} alt="ProductImg" className='w-full h-full rounded-sm object-cover group-hover:scale-110 transition-all brightness-35 group-hover:brightness-110' />
                </button>
                <button className='w-18 h-18 group overflow-hidden rounded-sm'>
                    <img src={img} alt="ProductImg" className='w-full h-full rounded-sm object-cover group-hover:scale-110 transition-all brightness-35 group-hover:brightness-110' />
                </button>  
            </div>
        </div>
        </>
    )
}

function Products():React.JSX.Element{

  return (
    <main className='background-image flex flex-col justify-center items-center gap-4 h-auto'>

        <nav className='flex justify-between items-center w-full py-2 px-4 sticky top-0 z-20'>
            <BackButtons />
            <ul className="flex flex-row space-x-7 font-semibold w-auto text-xl backdrop-blur-xs py-3 px-4 rounded-full">
                <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><Link to={'/'}><FontAwesomeIcon icon={faMagnifyingGlass} /></Link></li>
                <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><Link to={'/shop/cart'}><FontAwesomeIcon icon={faShoppingCart} /></Link></li>
                <li className='hover:-translate-y-1.5 transition-transform cursor-pointer'><Link to={'/'}><FontAwesomeIcon icon={faUser} /></Link></li>
            </ul>
        </nav>

        <section className='h-auto w-full grid grid-cols-2 max-[800px]:grid-cols-1 max-[800px]:grid-rows-2 gap-x-8 max-[800px]:gap-2 overflow-hidden'>
            
            {/*product images*/}
            <div className='w-full h-auto flex flex-col justify-start max-[800px]:justify-center items-end max-[800px]:items-center py-8 gap-y-4'>
                <ProductImg />
            </div>

            {/*product details*/}
            <div className='w-full h-auto flex flex-col justify-start max-[800px]:justify-center items-start max-[800px]:items-center py-8'>
                <ProductDetails />
            </div>

            <div className='row-start-2 max-[800px]:row-start-3 row-end-3 max-[800px]:row-end-4 col-start-1 col-end-3 max-[800px]:col-end-2 flex justify-center items-center'>

                <div className='flex flex-col justify-center items-center gap-8 w-3/4 max-[1023px]:w-[80%] px-4'>
                    <div className='flex flex-row justify-evenly items-center w-full max-[800px]:gap-8 max-[800px]:justify-center'>
                        <button className='text-2xl font-bold border-b-4 border-chronova-gold cursor-pointer'>Description</button>
                        <button className='text-2xl font-bold hover:border-b-4 hover:border-chronova-gold transition-all cursor-pointer'>Specifications</button>
                    </div>
                    <div className='flex justify-center items-center max-[800px]:w-full'>
                        <p className='w-2/3 max-[1023px]:w-[80%] text-md max-[800px]:w-full'>
                            Lorem ipsum dolor sit amet, 
                            consectetur adipisicing elit. 
                            Omnis quidem eos autem consequatur 
                            nihil quisquam iste, fugiat temporibus 
                            asperiores doloribus perspiciatis. 
                            Minima voluptates eveniet dolores 
                            quae molestiae, repudiandae expedita et!
                        </p>
                    </div>
                </div>

            </div>            

        </section>

        <section className='w-full h-auto bg-chronova-bg p-2 relative z-10 max-[800px]:rounded-t-4xl'>
            <div className='h-48 w-full max-[800px]:rounded-t-4xl flex flex-col justify-center items-center gap-4 py-8'>
                <h1 className='text-section text-center font-bold'>Others have also Puchesed</h1>
                <p className='text-center w-3/4'>Others have puchesed the following of our products from the above topic</p>
            </div>
            <div className='w-full h-auto flex flex-row justify-evenly items-center flex-wrap gap-y-13 py-8'>

                <ProductCards img={img} name='chronova' price={4567} />
                                
            </div>
        </section>

    </main>
  )
}

export default Products