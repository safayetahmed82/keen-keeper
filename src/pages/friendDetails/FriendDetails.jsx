import React from "react";
import { useLoaderData, useParams } from "react-router";


const FriendDetails = () => {
  const { id } = useParams();
  const friends = useLoaderData();
  const expectedFriend = friends.find((friend) => friend.id == id);
  const {
    
    name,
    picture,
    email,
    days_since_contact,
    status,
    tags,
    bio,
    goal,
    next_due_date,
  } = expectedFriend;
  
   const formattedDate = new Date(next_due_date).toLocaleDateString(
    "en-US",
    { month: "short", day: "numeric", year: "numeric" }
  );

  return (
    <div className="bg-[#f6f7f9] p-6">
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4 max-w-4xl mx-auto">
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <img
              src={picture}
              alt={name}
              className="w-16 h-16 rounded-full object-cover mx-auto mb-3"
            />
            <h3 className="font-bold text-slate-900">{name}</h3>

            <div className="mt-2">
              {status === "Overdue" && (
                <span className="badge bg-red-500 text-white border-none">
                  Overdue
                </span>
              )}
              {status === "Almost-Due" && (
                <span className="badge bg-yellow-500 text-white border-none">
                  Almost Due
                </span>
              )}
              {status === "On-Track" && (
                <span className="badge bg-green-500 text-white border-none">
                  On Track
                </span>
              )}
            </div>

            <div className="flex justify-center gap-2 flex-wrap mt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="badge bg-green-100 text-green-700 border-none text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="italic text-sm text-slate-500 mt-4">"{bio}"</p>
            <p className="text-xs text-slate-400 mt-1">Preferred: {email}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-2 flex flex-col divide-y divide-slate-100">
            <button className="py-3 text-sm text-yellow-600 hover:bg-slate-50 rounded-lg">
              Snooze 2 Weeks
            </button>
            <button className="py-3 text-sm text-slate-700 hover:bg-slate-50 rounded-lg">
              Archive
            </button>
            <button className="py-3 text-sm text-red-500 hover:bg-slate-50 rounded-lg">
              Delete
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow-sm text-center py-5">
              <p className="text-2xl font-bold text-slate-900">
                {days_since_contact}
              </p>
              <p className="text-xs text-slate-400 mt-1">Days Since Contact</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm text-center py-5">
              <p className="text-2xl font-bold text-slate-900">{goal}</p>
              <p className="text-xs text-slate-400 mt-1">Goal (Days)</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm text-center py-5">
              <p className="text-2xl font-bold text-slate-900">
                {formattedDate}
              </p>
              <p className="text-xs text-slate-400 mt-1">Next Due</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between">
            <div>
              <p className="font-semibold text-slate-900">Relationship Goal</p>
              <p className="text-sm text-slate-500 mt-1">
                Connect every <span className="font-bold">{goal}</span> days
              </p>
            </div>
            <button className="btn btn-sm">Edit</button>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="font-semibold text-slate-900 mb-4">Quick Check-In</p>
            <div className="grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center gap-2 border border-slate-200 rounded-lg py-4 hover:bg-slate-50">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
                </svg>
                <span className="text-sm">Call</span>
              </button>
              <button className="flex flex-col items-center gap-2 border border-slate-200 rounded-lg py-4 hover:bg-slate-50">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                </svg>
                <span className="text-sm">Text</span>
              </button>
              <button className="flex flex-col items-center gap-2 border border-slate-200 rounded-lg py-4 hover:bg-slate-50">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="6" width="14" height="12" rx="2" />
                  <path d="M16 10.5 22 7v10l-6-3.5Z" />
                </svg>
                <span className="text-sm">Video</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendDetails;
