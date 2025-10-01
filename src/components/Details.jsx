import React from 'react';
function Details({
    company,
    recent,
    featured,
    position,
    postedAt,
    contract,
    location,
    languages,
    tools,
    filter_f


}) {

function handleFilter(skill){
    filter_f(skill);
}

const Skills =({skill}) => (
<div className=' rounded-md bg-cyan-100 hover:bg-cyan-200 cursor-poimter py-1 px-3 m-1' >
<button onClick={ () => handleFilter(skill)}>
    {skill}
</button>
</div>
);
    return (
        <>
        <div className='flex-1 px-4 py-2' >
            <div className='flex items-center gap-2 '>

                <p className='font-semibold'>{company}</p>
                {recent ? <p 
                onClick={() => filter_f('New!')}
                className='bg-cyan-600 text-white text-xs rounded-full px-2 py-1 '>New!</p> : null}
                {featured ? <p
                onClick={() => filter_f('Featured')}
                className='bg-gray-800 text-white text-xs rounded-full px-2 py-1'>Featured</p> : null}

            </div>
            <p className='text-lg font-bold my-2' >{position}</p>
            <div className='flex gap-4 text-gray-700' >
                <small >{postedAt}</small>
                <small >{contract}</small>
                <small >{location}</small>
            </div>
        </div>
        <div className='flex flex-wwrap gap-2 mt-2'>
{[...languages,...tools].map( (Skill ,index )=>(
     <Skills  skill ={Skill} key={index}/>) )}
        </div>
</>
    );
}
export default Details;
