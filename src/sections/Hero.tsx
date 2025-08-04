'use client';
 import heroImage from '@/assets/hero.png'
 import Image from 'next/image';
export function Hero() {
  return <section className='pt-8 pb-20 md:pt-5 md:pb-10 bg-[radial-gradient(ellipse_200%_100%_at_bottom_left,#183EC2,#EAEEFE_66%)]'>
    <div className="container">
       <div className='md:flex items-center'>
        <div className='md:w-[478px]'>
            <div className="text-sm inline-flex border-[#222]/10 px-3 py-1 rounded-lg tracking-tight">Version 2.0 is here</div>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-b from-black to-[#001E80] text-transparent bg-clip-text mt-6">Transform Your
Brand with AI</h1>
          
           <p className="text-xl text-[#010D3E] tracking-tight mt-6">
            ADmyBRAND AI Suite revolutionizes digital marketing with
             intelligent automation, predictive analytics, 
             and personalized campaigns that drive real results.
           </p>
           <div className="flex gap-1 items-center mt-[30px]">
            <button className="bg-black text-white px-4 py-2 rounded-lg font-medium inline-flex justify-center tracking-tight">Get for free</button>
            <button className="bg-amber-400 text-white px-4 py-2 rounded-lg font-medium inline-flex justify-center tracking-tight">Learn More</button>
           </div>
           
        </div>
        <div className='mt-20 md:mt-0 md:h-[648px]md:flex-1 relative'>
        <Image src={heroImage} alt="hero image" className='md:absolute md: h-full md: w-auto md:max-w-none md:-left-6'/>

        </div>
        </div>
    </div>
    
   

  </section>
  
}
