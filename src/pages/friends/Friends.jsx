
import React, { useContext } from 'react'
import { FriendContext } from '../../context/FriendContext'

const Friends = () => {
  const {contact } = useContext(FriendContext) 
  
  return (
  
    <>
      {
        contact.map ((item)=>(
         <div key={`${item.id}-${item.type}`}>
            <p>{item.name}</p>
            <p>{item.type}</p>
         </div> 
        ))
      }
  
    </>
  )
}

export default Friends