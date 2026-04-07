import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      {/* ABOUT TITLE */}
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1='ABOUT' text2='US' />
      </div>

      {/* ABOUT CONTENT */}
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img 
          className='w-full md:max-w-[450px]' 
          src={assets.about_img} 
          alt="About Us" 
        />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit...
          </p>

          <p>
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris...
          </p>

          <p>
            Duis aute irure dolor in reprehenderit...
          </p>

          <b className='text-gray-800'>Our Vision</b>

          <p>
            Duis aute irure dolor in reprehenderit...
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US TITLE */}
      <div className='text-xl py-4 text-center'>
        <Title text1='WHY' text2='CHOOSE US?' />
      </div>

      {/* CARDS SECTION */}
      <div className='flex flex-col md:flex-row text-sm mb-20 gap-5'>
        
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance</b>
          <p className='text-gray-600'>
            Ut enim ad minim veniam...
          </p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience</b>
          <p className='text-gray-600'>
            Ut enim ad minim veniam...
          </p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Services</b>
          <p className='text-gray-600'>
            Ut enim ad minim veniam...
          </p>
        </div>

      </div>
      <NewsLetterBox />

    </div>
  )
}

export default About