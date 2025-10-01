import React, { useEffect } from 'react'
import { useState } from 'react'
import Header from './components/Header.jsx';
import ListingsData from './data/data.js';
import Jobcards from './components/Jobcards.jsx';
import FilterItem from './components/FilterItem.jsx';
import './index.css'

function App() {
  const [listings, setListings] = useState([]);
  const [filters, setFilter] = useState([])

  useEffect(() => {
    if (filters.length === 0) {
      console.log("loading all listings:", ListingsData);
      setListings(ListingsData);
    }
  }, [filters]);
   
 

  const filteringListings = (filter_by = '') => {
    if (!filters.includes(filter_by) && filter_by !== '')
      setFilter([...filters, filter_by]);

    setListings(
      ListingsData.filter(listing =>
       filters.every (f =>[...listing.languages, ...listing.tools].includes(filter_by))
        ))
  }

  return (
    <div className=' flex flex-col min-h-screen bg-cyan-50'>
      <Header  />      
    <div className='pt-16 flex flex-col items-center'>
      <div className='flex justify-center items-center h-12'>
        {filters.map((filter, index) => <FilterItem item={filter} key={index} />)}

      </div>

      <div className="grid  p-10 justify-center items-center text-gray-900">
        {listings.map(listing => (<Jobcards listing={listing} key={listing.id} filtering={filteringListings} />
        ))}
      </div>
      </div>
    </div>
  );
}

export default App;
