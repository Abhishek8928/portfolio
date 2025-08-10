import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full py-6  sticky top-0 left-0  flex justify-between items-center">
      <img className="w-[40px]" src="./logo-2.png" alt="" />

       <ul className='flex gap-4 items-center font-pop'>

                   
                    <li className='text-white text-base font-medium'>Work</li>
                    <li className='text-white text-base font-medium'>About</li>
                    <li className='text-white text-base font-medium'>Contact</li>
                </ul>
    </nav>
  );
};

export default Navbar;
