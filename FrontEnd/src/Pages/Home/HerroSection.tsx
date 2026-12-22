import React from 'react'
import { useNavigate } from 'react-router-dom'
import { PrimaryButtons } from '../../Components/Buttons'
import img from '../../assets/Img/WatchTransparent.png'
import img2 from '../../assets/Img/4d141d45fecbb71868c5894ea4d400f8.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faCrown } from '@fortawesome/free-solid-svg-icons'

function HerroSection():React.JSX.Element{
    const nav = useNavigate()
  return (
    <section className='h-full w-full grid grid-cols-2 gap-6 max-md:grid-cols-1 overflow-hidden'>
        <div className='h-auto w-full flex justify-end max-md:justify-center items-center max-md:mt-20'>

            <div className='w-2/3 flex flex-col justify-center items-start max-md:items-center gap-8 max-lg:gap-1.5'>
                <p className='text-chronova-gold max-lg:text-xs font-bold text-sm'><FontAwesomeIcon icon={faCrown}/> PREMIUM WATCHES</p>
                <h1 className='text-hero'>Timeless <br /> by Design.</h1>
                <p className='text-md min-md:text-2xl'>Experience elegance, precision and craftsmanship in every detail.</p>

                <PrimaryButtons icon={faArrowRight} type='button' func={():void=>{nav('/collection')}} text='Shop Collection'/>
            </div>

        </div>
        <div className='h-full w-full flex justify-center items-center overflow-hidden'>
            <div className='h-full w-full flex flex-col justify-center items-start max-md:items-center overflow-hidden'>
                <img src={img} alt='SectionImg' className='h-190 max-lg:h-130 man-xs:h-90'/>
                <img src={img2} alt="RockImg" className='-translate-y-24' />
            </div>
        </div>
    </section>
  )
}

export default HerroSection