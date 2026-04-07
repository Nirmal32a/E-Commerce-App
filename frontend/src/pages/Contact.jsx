import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1='CONTACT' text2='US' />
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
         <img className='w-full md:max-w-[450px]' src={assets.contact_img} alt="" />
         <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-600'>123 Main St.</p>
          <p className='text-gray-600'>Cityville, ST 12345</p>
          <p className='text-gray-600'>Email: info@ourstore.com</p>
          <p className='text-gray-600'>Phone: (123) 456-7890</p>
          <p className='font-semibold text-xl text-gray-600'>Carrers at Forever</p>
          <p className='text-gray-600'>We are always looking for talented individuals to join our team. If you are interested in working with us, please send your resume and cover letter to.</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>

         </div>
      </div>
      <NewsletterBox />

    </div>
  )
}

export default Contact
