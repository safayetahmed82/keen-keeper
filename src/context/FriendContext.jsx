import React, { createContext, useState } from 'react'
import { toast } from 'react-toastify';

export const FriendContext= createContext();

const FriendProvider = ({children}) => {
    
    const [contact , setContact]=useState([]);
    const handleAdd =(friend,type)=>{
    console.log("FRIEND RECEIVED:", friend);
    console.log("TYPE RECEIVED:", type);
    const isExist = contact.find(
    item=>
    item.id===friend.id &&
    item.type===type);
    if(isExist){
    toast.error ('its added alredy')
    return
    }

    setContact([
     ...contact , {
     ...friend,
     type:type,
    
    },
     
    ])
    toast.success (`${friend.name} is  added`) 
   };
   const data ={
    contact,setContact,handleAdd,
   }
  return <FriendContext.Provider value={data}>
    {children}
  </FriendContext.Provider>
}

export default FriendProvider