import React from 'react';
import headerImg from '../public/images/bg-header-desktop.jpeg';
function Header  () {
  return (
    <div className=' w-full max-h-[25vh] overflow-hidden'>
     <img src={headerImg} className=' h-full w-full  object-cover'/>
     
    </div>
  );
}

export default Header;
