import React from 'react'
import NavigationBar from '../../Components/NavigationBar'
import HerroSection from './HerroSection'
import Footer from '../../Components/Footer'

function Collection():React.JSX.Element{
  return (
    <main className='background-image'>
        <NavigationBar />
        <HerroSection />
        <Footer />
    </main>
  )
}

export default Collection