import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useNavigate } from 'react-router-dom'
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons'
import { type IconProp } from '@fortawesome/fontawesome-svg-core'

type Props<T> = {
    icon:IconProp,
    type:"submit"|"reset"|"button",
    text:string,
    func:T
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PrimaryButtons({icon,type,text,func}:Props<any>):React.JSX.Element{
  return (
    <button type={type} onClick={func} className='group px-5 py-3 main-btn-gradiebt rounded-full text-chronova-bg font-bold w-65 flex flex-row justify-center items-center hover:-translate-y-1 transition-transform'>
        {text} <span className='translate-x-3 group-hover:translate-x-7 transition-transform'><FontAwesomeIcon icon={icon}/></span>
    </button>
  )
}


type InckrimentProps<T> = {
    icon:IconProp,
    func:T
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CountButtons({icon,func}:InckrimentProps<any>):React.JSX.Element{
  return (
    <button onClick={func} className='py-2.5 px-2.5 bg-chronova-bg-elevated rounded-sm'><FontAwesomeIcon icon={icon}/></button>
  )
}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function PrimaryFormButtons({icon,type,text,func}:Props<any>):React.JSX.Element{
  return (
    <button type={type} onClick={func} className='group px-5 py-3 main-btn-gradiebt rounded-full text-chronova-bg font-bold w-70 flex flex-row justify-center items-center hover:-translate-y-1 transition-transform'>
        {text} <span className='translate-x-3 group-hover:translate-x-7 transition-transform'><FontAwesomeIcon icon={icon}/></span>
    </button>
  )
}

type GProps<T> = {
    icon:string,
    type:"submit"|"reset"|"button",
    text:string,
    func:T
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function GoogleButtons({icon,type,text,func}:GProps<any>):React.JSX.Element{
  return (
    <button type={type} onClick={func} className='group px-5 py-3 rounded-full border border-chronova-muted bg-chronova-ivory font-bold w-70 flex flex-row justify-center items-center hover:-translate-y-1 transition-transform'>
      <span className='-translate-x-3'><img src={icon} alt='Logo' className='h-6 w-6'/></span>  {text} 
    </button>
  )
}

export function BackButtons():React.JSX.Element{
  const nav = useNavigate()
  return(
    <button onClick={()=>nav(-1)} className='p-3 rounded-full text-lg backdrop-blur-xs hover:-translate-y-2 transition-transform'>
      <FontAwesomeIcon icon={faChevronLeft} />
    </button>
  )
}