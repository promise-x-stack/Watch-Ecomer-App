import React from 'react'
import NavigationBar from '../../Components/NavigationBar'
import HerroSection from './HerroSection'
import CollectionSection from './CollectionSection'
import NewArival from './NewArival'
import Footer from '../../Components/Footer'
//import Model from './Model.tsx'


export default function Home():React.JSX.Element {
  return (
    <section className='background-image h-auto w-full'>
        <NavigationBar />
        <HerroSection />
        <CollectionSection />
        <NewArival/>
        <Footer />
    </section>
  )
}

