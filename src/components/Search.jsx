import React from 'react'

const Search = ({search,setSearch}) => { 
  return (
    <div>
      <input 
      value={search}
      onChange={(e)=>{setSearch(e.target.value)}}
      type="text" placeholder='search here .......' className='p-4  w-96 border rounded-xl' />
    </div>
  )
}

export default Search
