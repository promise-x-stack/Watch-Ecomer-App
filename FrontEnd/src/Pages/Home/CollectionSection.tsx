import React, { useId } from 'react'
import { CollectionCards } from '../../Components/Cards'

import img from '../../assets/products/1102889396319441798.jpeg'
import img2 from '../../assets/products/560627853599235765.jpeg'
import img3 from '../../assets/products/MechanicalWatch.jpg'
import img4 from '../../assets/products/OldWatch.jpg'

const images = [
        {
            imag:img,
            header:"Classic",
            text:"Timeless enginearing"
        },
        {
            imag:img2,
            header:"Sport",
            text:"Build for more"
        }, 
        {
            imag:img3,
            header:"Automatique",
            text:"Powered by you"
        }, 
        {
            imag:img4,
            header:"Laxury",
            text:"Expirience confort"
        }
    ]

function CollectionSection():React.JSX.Element{
    const id:string = useId()
    console.log(id)
  return (
    <section className='bg-chronova-bg flex flex-col justify-center items-center'>
        <div className='w-full h-50 flex flex-col justify-center items-center font-bold'>
            <h1 className='text-section'>Our Collections</h1>
            <p>Discover Our Current Collection</p>
        </div>
        <div className='w-full flex flex-row max-[396px]:flex-wrap justify-center items-center py-7 px-4 gap-15'>

            {
                images.map((e)=>(
                <CollectionCards key={id} img={e.imag} header={e.header} text={e.text}/>
                ))
            }
            
        </div>
    </section>
  )
}

export default CollectionSection