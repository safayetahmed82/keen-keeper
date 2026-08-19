import React from 'react'

const Banner = () => {
  return (
     <div className="bg-[#f2f5f7] py-10 sm:py-14 px-4">
     
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
          Friends to keep close in your life
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Your personal shelf of meaningful connections. Browse, tend, and
          nurture the relationships that matter most.
        </p>
 
        {/* Button */}
        <button className="btn mt-5 bg-[#1f4a3d] text-white border-none hover:bg-[#173a30]">
          + Add a Friend
        </button>
      </div>
 
     
      <div className="mt-10 max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm text-center py-6">
          <p className="text-2xl font-bold text-slate-900">10</p>
          <p className="text-xs text-slate-500 mt-1">Total Friends</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm text-center py-6">
          <p className="text-2xl font-bold text-slate-900">3</p>
          <p className="text-xs text-slate-500 mt-1">On Track</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm text-center py-6">
          <p className="text-2xl font-bold text-slate-900">6</p>
          <p className="text-xs text-slate-500 mt-1">Need Attention</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm text-center py-6">
          <p className="text-2xl font-bold text-slate-900">12</p>
          <p className="text-xs text-slate-500 mt-1">Interactions This Month</p>
        </div>
      </div>
    </div>
  )
}

export default Banner