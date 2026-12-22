import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShoppingBag, faStar } from '@fortawesome/free-solid-svg-icons'

interface colletionType {
    img:string,
    header:string,
    text:string
}

export function CollectionCards({img,header,text}:colletionType):React.JSX.Element{
  return (
    <div className='h-[7cm] w-[7cm] max-[1023px]:w-[4cm] max-[396px]:w-[7cm] max-[1023px]:hover:w-[7cm] transition-all rounded-luxury overflow-hidden group flex flex-col justify-end items-start hover:cursor-pointer relative'>
        <div className='absolute z-20 px-8 py-4'>
            <p className='text-3xl font-bold'>{header}</p>
            <p className='text-md'>{text}</p>
        </div>
        <img src={img} alt="ProductOne" className='h-full w-full object-cover rounded-luxury brightness-60 group-hover:scale-110 transition-all'/>
    </div>
  )
}

interface ProductType{
  img:string,
  name:string,
  price:number,
}

export function ProductCards({img,name,price}:ProductType):React.JSX.Element{
  return (
    <div className='h-[9cm] w-[7cm] bg-chronova-bg rounded-[5px] hover:-translate-y-2 cursor-pointer group transition-all'>
      <div className='h-[85%] w-full overflow-hidden rounded-t-[5px] flex flex-col justify-end items-end'>
        <img src={img} alt="ProductImg" className='h-full w-full rounded-t-[5px] group-hover:scale-107 transition-transform object-cover brightness-110'/>
        <span className='absolute p-2.5'>
          <span className='bg-chronova-bg p-2.5 rounded-sm group-hover:text-chronova-gold transition-colors'>
            <FontAwesomeIcon icon={faShoppingBag}/>
          </span>
        </span>
      </div>
      <div className='flex flex-row justify-between items-center px-1 py-3'>
        <p className='font-bold'>{name}</p>
        <p><span className='text-xs'>Ksh</span> {price}</p>
      </div>
    </div>
  )
}

interface ShopCard{
  img:string,
  name:string,
  price:number,
  ratings:string,
  element:React.JSX.Element
}

export function ShorpCards({ img, name, price, ratings, element }:ShopCard):React.JSX.Element{
  return (
    <div className='flex flex-row justify-evenly items-center py-2 border-b border-chronova-bg-elevated max-[700px]:grid max-[700px]:grid-cols-2'>
      <div className='h-25 w-25 rounded-sm overflow-hidden group'>
        <img src={img} alt="ProductImg" className='h-full w-full object-cover brightness-110 rounded-sm group-hover:scale-110 transition-transform' />
      </div>
      <div className='w-2/5 max-[700px]:col-start-1 max-[700px]:col-end-3 max-[700px]:row-start-2 max-[700px]:w-full max-[700px]:py-3'>
        <p className='text-lg font-bold'>{name}</p>
        <p><span className='text-xs'>Ksh</span> {price}</p>
        <p>
          <span className='text-chronova-gold'><FontAwesomeIcon icon={faStar}/></span> {ratings}
        </p>
      </div>
      {element}
    </div>
  )
}
