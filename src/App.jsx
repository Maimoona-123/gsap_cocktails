import gsap from 'gsap';
import {ScrollTrigger, SplitText} from 'gsap/all';
gsap.registerPlugin(ScrollTrigger, SplitText);

import React from 'react'
import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';
import Cocktails from './component/Cocktails/Cocktails';

const App = () => {
  return (
    <main>
        <Navbar/>
        <Hero/>
        <Cocktails/>

    </main>
  )
}

export default App