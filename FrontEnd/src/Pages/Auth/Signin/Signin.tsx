import React from 'react'
import Input from '../../../Components/Input'
import { useMediaQuery } from 'react-responsive'
import { PrimaryFormButtons, GoogleButtons } from '../../../Components/Buttons'
import img from '../../../assets/Img/ClassyImg.jpeg'
import logo from '../../../assets/logos/Luxurious_Golden_Geometric_Crown_Emblem.png'
import logo2 from '../../../assets/logos/google.png'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

function SideBaner():React.JSX.Element{
    return(
    <>
    <div className='w-full h-full flex flex-col justify-between items-start overflow-hidden relative'>
        <img src={img} alt='BanerImage' className='absolute w-full h-full object-cover brightness-40'/>
        <div className='h-full relative z-10 flex flex-col justify-between items-start'>
            <div className='flex flex-row items-center'>
                <img src={logo} alt="Logo" className='h-20 w-20' />
                <h1 className='text-2xl'>Chronova</h1>
            </div>
            <div className='h-1/2 w-full flex flex-col justify-center items-start gap-4 px-4'>
                <p className='text-section font-bold'>Welcome Back</p>
                <p className='text-2xl'>Sign in to continue your <br /> journey with Chronova.</p>
            </div>
        </div>
    </div>
    </>
    )
}

function InputForm():React.JSX.Element{
    return(
        <div className='h-full w-full relative z-10 text-chronova-bg flex flex-col justify-center items-center'>
            <div className='w-full flex flex-col justify-center items-center'>
              
              <h1 className='text-5xl max-[375px]:text-3xl font-bold'>CHRONOVA</h1>
            </div>
            
            <form className='h-3/5 max-[375px]:h-full w-2/3 max-[1023px]:w-full flex flex-col justify-evenly items-center'>
                <Input err={false} type="text" id="emailaddress" placeholder="Email address" />
                <Input err={false} type="password" id="password" placeholder="Password" />
                <label className='w-[70%] font-bold'>Forgot Password?</label>
                <PrimaryFormButtons type='submit' text='Sign in' icon={faArrowRight} func={()=>null}/>
                <label className='font-bold'>or</label>
                <GoogleButtons type='button' text='Continue with google' icon={logo2} func={()=>null}/>
                <label>Don't have an account? <Link to={'/auth/signup'}><span className='font-bold text-md'>Sign up</span></Link></label>
            </form>
        </div>
    )
}

function Descktop():React.JSX.Element{
    return(
        <section className='h-screen w-screen grid grid-cols-2 overflow-hidden'>
            <SideBaner/>
            <div className='form-background-image h-full w-full overflow-hidden'>
                <InputForm/>
            </div>
        </section>
    )
}

function Mobile():React.JSX.Element{
    return(
        <section className='h-screen w-screen grid grid-cols-1 overflow-hidden'>
            <div className='form-background-image h-full w-full overflow-hidden'>
                <InputForm/>
            </div>
        </section>
    )
}


function Signin():React.JSX.Element{
      const isDesktop = useMediaQuery({ query: '(min-width: 1024px)' });
      const isMobile = useMediaQuery({ query: '(max-width: 1023px)' });
      return (
          <>
          { isDesktop && <Descktop/> }
          { isMobile && <Mobile/> }
          </>
      )
}

export default Signin