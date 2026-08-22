
import React, { useContext } from 'react'
import { FriendContext } from '../../context/FriendContext'
import { FaPhone, FaComment, FaVideo } from "react-icons/fa";

const Friends = () => {
  const {contact } = useContext(FriendContext) 
  
  return (
  
    <>
     <div className="border border-base-300 rounded-xl min-h-[330px] p-5 shadow-sm">
      <h2 className='text-lg font-semibold mb-5'> </h2>

      {
        contact.length ===0 &&(
          <p className='text-center text-gray-500 py-10'>
            YOUR TIMELINE IS EMPTY.
          </p>
        )
      }
    <div className="space-y-5 container mx-auto">
          <h1 className='text-3xl font-extrabold '>Timeline</h1>
          <input type="text" placeholder='Filter' />
           {
        contact.map ((item)=>(
         <div key={`${item.id}-${item.type}`} className="flex items-center justify-between  bg-base-200  rounded-xl p-3">

         <div className="flex items-center gap-3 ">

                  <div className="avatar ">
                    <div className="">
                       {item.type==='Call' && <FaPhone className="text-2xl" ></FaPhone>}
                       {item.type==='Text'&& <FaComment className="text-2xl" ></FaComment>}
                       {item.type=='Video' && <FaVideo className="text-2xl" ></FaVideo>}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium">
                      {item.type} with {item.name}
                    </h3>

                    <p className="text-xs text-base-content/60">
                      {item.next_due_date}
                    </p>
                  </div>

                </div>



            {/* <div>
              {item.type==='Call' && <FaPhone></FaPhone>}
              {item.type==='Text'&& <FaComment></FaComment>}
              {item.type=='Video' && <FaVideo></FaVideo>}
            </div>
            <div>
               { item.type } with {item.name}

            </div> */}
            
         </div> 
        ))
      }
    </div>
     </div>
    </>
  )
}

export default Friends