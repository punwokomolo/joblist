import React from 'react';

 function Image({src, alt=''}) {
  return (
    <div className="flex-2 p-2">
      <img src={src} alt={alt}/> 
    </div>
  );
}

export default Image;
