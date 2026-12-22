import React from 'react'

interface prop{
    type:string,
    placeholder:string,
    id:string,
    err:boolean
}

function Input({type, placeholder,id,err}:prop):React.JSX.Element{
  return (
    <input type={type} id={id} placeholder={placeholder} className={err?'bg-chronova-ivory w-[80%] py-3 px-8 rounded-luxury border-2 border-chronova-error focus:outline-0':'bg-chronova-ivory w-[80%] py-3 px-8 rounded-luxury border-2 border-amber-50 focus:outline-0'}/>
  )
}

export function ContuctInput({type, placeholder,id,err}:prop):React.JSX.Element{
  return (
    <input type={type} id={id} placeholder={placeholder} className={err?'bg-chronova-ivory w-full py-3 px-8 rounded-luxury border-2 border-chronova-error focus:outline-0':'bg-chronova-bg-elevated w-full py-3 px-8 rounded-luxury border-2 border-chronova-border focus:outline-0'}/>
  )
}


interface TextAreaprop{
  placeholder:string,
  id:string,
  err:boolean
}

export function TextAreaInput({placeholder,id,err}:TextAreaprop):React.JSX.Element{
  return (
    <textarea id={id} placeholder={placeholder} className={err?'bg-chronova-ivory w-full py-3 px-8 rounded-luxury border-2 border-chronova-error focus:outline-0 scrollbar-none max-h-full':'bg-chronova-bg-elevated w-full py-3 px-8 rounded-luxury border-2 border-chronova-border focus:outline-0 scrollbar-none max-h-full'}/>
  )
}

export default Input