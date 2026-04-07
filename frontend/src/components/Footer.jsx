import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr-1fr-1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
            <img src={assets.logo} className='mb-5 w-32' alt="" />
            <p className='w-full md:w-2/3 text-gray-800'>Your trusted source for the latest trends in fashion and lifestyle.</p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li><a href="#" className='text-gray-600 hover:text-gray-800'>Home</a></li>
                <li><a href="#" className='text-gray-600 hover:text-gray-800'>About Us</a></li>
                <li><a href="#" className='text-gray-600 hover:text-gray-800'>Privacy Policy</a></li>
                <li><a href="#" className='text-gray-600 hover:text-gray-800'>Terms of Service</a></li>
            </ul>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li><a href="#" className='text-gray-600 hover:text-gray-800'>Contact Us +91 1234567890</a></li>
                <li><a href="#" className='text-gray-600 hover:text-gray-800'>Support</a></li>
                <li><a href="#" className='text-gray-600 hover:text-gray-800'>FAQ</a></li>
            </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-sm text-center'>© 2026 E-Commerce App. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
