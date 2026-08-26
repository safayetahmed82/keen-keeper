import React, { useContext, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Call from "/images/call.png";
import Text from "/images/text.png";
import Video from "/images/video.png";
import { FriendContext } from "../../context/FriendContext";

const FriendDetails = () => {
  const { id } = useParams();
  const friendId = Number(id);
  const friends = useLoaderData();
  const expectedFriend = friends.find((friend) => friend.id == friendId);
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

  const formattedDate = new Date(next_due_date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const { handleAdd } = useContext(FriendContext);

  return (
    <div className="bg-[#f6f7f9] p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <img
              src={`${import.meta.env.BASE_URL}${picture.replace(/^\//, "")}`}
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
              <button
                onClick={() => handleAdd(expectedFriend, "Call")}
                className="flex flex-col items-center gap-2 border border-slate-200 rounded-lg py-4 hover:bg-slate-50"
              >
                <img src={Call} />

                <span className="text-sm">Call</span>
              </button>
              <button
                onClick={() => handleAdd(expectedFriend, "Text")}
                className="flex flex-col items-center gap-2 border border-slate-200 rounded-lg py-4 hover:bg-slate-50"
              >
                <img src={Text} />
                <span className="text-sm">Text</span>
              </button>
              <button
                onClick={() => handleAdd(expectedFriend, "Video")}
                className="flex flex-col items-center gap-2 border border-slate-200 rounded-lg py-4 hover:bg-slate-50"
              >
                <img
                  className="width=50
                     height=50"
                  src={Video}
                />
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
