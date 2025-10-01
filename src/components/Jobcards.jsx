
import React from 'react';
import Image from './image';
import Details from './Details';

function Jobcards({ listing, filtering })  {
    const rules = ['bg-white',listing.featured ? 'featured-item' : '',
     'max-w-4xl', 'p-4',' mb-10', 'shadow-lg', 'flex',  'items-center'].filter(Boolean).join(' '); 
  return (
    <div className={rules}>
      <Image src={listing.logo} alt={listing.company} />
      <Details 
      company={listing.company}
      recent={listing.new}
      featured={listing.featured}
      position={listing.title}
      postedAt={listing.postedAt}
      contract={listing.contract}
      location={listing.location}
      languages={listing.languages}
      tools={listing.tools}
    filter_f={filtering}
      />
    </div>
  );
}

export default Jobcards;
