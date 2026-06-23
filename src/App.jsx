import gsap from 'gsap';
import {ScrollTrigger, SplitText} from 'gsap/all';
gsap.registerPlugin(ScrollTrigger, SplitText);

import React from 'react'
import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';
import Cocktails from './component/Cocktails/Cocktails';
import About from './component/About/About';
import Art from './component/Art/Art';
import Menu from './component/Menu/Menu';
import Contact from './Contact/Contact';

const App = () => {
  return (
    <main>
        <Navbar/>
        <Hero/>
        <Cocktails/>
        <About/>
        <Art/>
        <Menu/>
        <Contact/>

    </main>
  )
}

export default App