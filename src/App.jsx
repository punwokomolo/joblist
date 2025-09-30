import React, { useEffect } from 'react'
import { useState } from 'react'
import Header from './components/Header.jsx';
import ListingsData from './data/data.json';
import Jobcards from './components/Jobcards.jsx';
import FilterItem from './components/FilterItem.jsx';

function App() {
  const [listings, setListings] = useState([]);
  const [filters, setFilter] = useState([])

  useEffect(() => {
    if (filters.length == 0)
      setListings(ListingsData);
  }, [filters])

  const filteringListings = (filter_by = '') => {
    if (!filters.includes(filter_by) && filter_by !== '')
      setFilter([...filters, filter_by]);

    setListings(
      listings.filter(listing => [...listing.languages, ...listing.tools].includes(filter_by)))
  }

  return (
    <div className='container flex flex-col min-h-screen bg-cyan-50'>
      <Header  />      
    <div className='pt-16 container mx-auto '>
      <div className='flex justify-center items-center h-12'>
        {filters.map((filter, index) => <FilterItem item={filter} key={index} />)}

      </div>

      <div className="grid p-16 justify-center items-center text-gray-900">
        {listings.map(listing => (<Jobcards listing={listing} key={listing.id} filtering={filteringListings} />
        ))}
      </div>
      </div>
    </div>
  );
}

export default App;
