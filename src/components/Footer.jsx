

import React from 'react'
import { div } from 'three/tsl'

const Footer = () => {
  return (
    <div className="pt-[120px] pb-[80px] flex justify-between items-center">

        <div className="footer-left">
            <div className="tags font-pop">
                <h5 className='font-semibold text-sm mb-4 uppercase text-muted-dark'>Version</h5>
                <p className='text-white text-base font-medium'>2022 © Edition</p>
            </div>
        </div>

        <div className="footer-right">

            <div className='font-pop'>
                <h5 className='font-semibold text-sm mb-4 uppercase text-muted-dark'>Socials</h5>
                <ul className='flex gap-4 items-center font-pop'>

                   
                    <li className='text-white text-base font-medium'>Instagram</li>
                    <li className='text-white text-base font-medium'>Linkedin</li>
                    <li className='text-white text-base font-medium'>Twitter</li>
                </ul>
            </div>

        </div>

    </div>
  )
}

export default Footer