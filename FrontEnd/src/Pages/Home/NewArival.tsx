import React from 'react'
import { ProductCards } from '../../Components/Cards'
import img from '../../assets/products/560627853599235765.jpeg'
import img2 from '../../assets/products/MechanicalWatch.jpg'
import img3 from '../../assets/products/1102889396319441798.jpeg'

function NewArival():React.JSX.Element{
  return (
    <section className='flex flex-col justify-center items-center bg-chronova-bg'>
        <div className='w-full h-50 flex flex-col justify-center items-center font-bold'>
            <h1 className='text-section'>New Arivals</h1>
            <p>Get Our Latests Collections</p>
        </div>
        <div className='w-[80%] p-3 flex flex-wrap flex-row justify-around items-center gap-y-8 mb-4'>

            <ProductCards img={img} name='chronova rolex' price={9909}/>
            <ProductCards img={img2} name='chronova philip' price={6789}/>
            <ProductCards img={img3} name='chronova rolex' price={15789}/>
            
        </div>
    </section>
  )
}

export default NewArival