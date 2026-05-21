import gsap from 'gsap';
import {ScrollTrigger, SplitText} from 'gsap/all';
gsap.registerPlugin(ScrollTrigger, SplitText);

import React from 'react'
import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';

const App = () => {
  return (
    <main>
        <Navbar/>
        <Hero/>
        
    </main>
  )
}

export default App