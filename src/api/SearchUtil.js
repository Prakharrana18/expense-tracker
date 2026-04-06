import { useEffect, useState } from "react"


export const filterData=(debounceSearchTerm,expense)=>{

    const matechedSearch= expense.filter((item)=>
        item.title.toLowerCase().includes(debounceSearchTerm.toLowerCase())||
    item.category.toLowerCase().includes(debounceSearchTerm.toLowerCase()))

        // console.log(matechedSearch)
    return matechedSearch;

}

 export function useDebounce(search,delay){
const [debouceValue,setDebounceValue]= useState(search)
    useEffect(()=>{

       const handler = setTimeout(()=>{
        setDebounceValue(search)
       },delay)

       return()=>{
        clearTimeout(handler);
       }

    },[search,delay])

    return debouceValue;

 }