import React from 'react'
import NavigationBar from '../../Components/NavigationBar'
import Footer from '../../Components/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faPaperPlane, faEnvelope, faLocationDot, faClock } from '@fortawesome/free-solid-svg-icons'
import { ContuctInput, TextAreaInput } from '../../Components/Input'
import { PrimaryFormButtons } from '../../Components/Buttons'

function Contact():React.JSX.Element{
  return (
    <>
        <NavigationBar />
        <main className='h-auto w-full background-image flex flex-col justify-center items-center'>

            <section className='h-dvh w-full grid grid-cols-2 gap-2 max-[1023px]:grid-cols-1 max-[1023px]:h-auto'>
                <div className='h-full w-full flex flex-col justify-center items-end max-[1023px]:items-center'>
                    <div className='h-3/4 w-4/5 p-2 max-[1023px]:w-4/5'>
                        <div>
                            <h1 className='text-section font-bold'>Contact Us</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                                Quaerat doloribus corrupti in ea, doloremque consequuntur quod numquam.
                            </p>
                        </div>
                        <div className='py-8 flex flex-col justify-evenly items-start h-3/4 max-[1023px]:w-full max-[1023px]:h-full gap-2'>

                            <div className='flex flex-row justify-start items-center px-2 gap-8'>
                                <span className='text-3xl text-chronova-gold p-4 border border-chronova-gold rounded-full'><FontAwesomeIcon icon={faPhone} /></span>
                                <span className='flex flex-col justify-between items-start gap-1'>
                                    <span className='text-md font-bold'>+254 123456789</span>
                                    <span className='text-sm'>Mon-Sat, 8:00 AM - 8:00PM</span>
                                </span>
                            </div>

                            <div className='flex flex-row justify-start items-center px-2 gap-8'>
                                <span className='text-3xl text-chronova-gold p-4 border border-chronova-gold rounded-full'><FontAwesomeIcon icon={faEnvelope} /></span>
                                <span className='flex flex-col justify-between items-start gap-1'>
                                    <span className='text-md font-bold'>chronova@gmail.com</span>
                                    <span className='text-sm'>We reply within 24 hours</span>
                                </span>
                            </div>

                            <div className='flex flex-row justify-start items-center px-2 gap-8'>
                                <span className='text-3xl text-chronova-gold p-4 border border-chronova-gold rounded-full'><FontAwesomeIcon icon={faLocationDot} /></span>
                                <span className='flex flex-col justify-between items-start gap-1'>
                                    <span className='text-md font-bold'>Nairobi, Kenya</span>
                                    <span className='text-sm'>123 Luxury Avenue, Westlands</span>
                                </span>
                            </div>

                            <div className='flex flex-row justify-start items-center px-2 gap-8'>
                                <span className='text-3xl text-chronova-gold p-4 border border-chronova-gold rounded-full'><FontAwesomeIcon icon={faClock} /></span>
                                <span className='flex flex-col justify-between items-start gap-1'>
                                    <span className='text-md font-bold'>Our Hours</span>
                                    <span className='text-sm'>Mon-Sat:8:00 AM - 8:00PM</span>
                                </span>
                            </div>

                        </div>
                    </div>
                </div>

                <div className='h-full w-full flex justify-center items-center'>
                    <div className='h-3/4 w-2/3 bg-chronova-bg rounded-md border border-chronova-bg-elevated flex justify-center items-center max-[1023px]:w-[90%] max-[1023px]:py-4 max-[1023px]:px-0'>
                        <form action="" className='h-full w-full p-8 flex flex-col justify-center items-center gap-8'>

                            <div className='flex flex-col w-full gap-2'>
                                <label htmlFor="input" className='text-sm font-bold'>Full Name*</label>
                                <ContuctInput type='text' placeholder='name' id='ljo' err={false}/>
                            </div>

                            <div className='flex flex-col w-full gap-2'>
                                <label htmlFor="input" className='text-sm font-bold'>Email*</label>
                                <ContuctInput type='mail' placeholder='Email' id='ljo' err={false}/>
                            </div>

                            <div className='flex flex-col w-full gap-2 h-[5cm]'>
                                <label htmlFor="input" className='text-sm font-bold'>Massage*</label>
                                <TextAreaInput placeholder='Massage' id='ljo' err={false} />
                            </div>
                            <PrimaryFormButtons icon={faPaperPlane} text='Send Massege' type='submit' func={():void=>{}} />

                        </form>
                    </div>
                </div>
            </section>
            <span className='w-4/5 h-px bg-chronova-gold'></span>
            <Footer />
        </main>
    </>
  )
}

export default Contact