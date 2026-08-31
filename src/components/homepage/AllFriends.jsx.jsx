import React, { use, Suspense } from "react";
import { Link } from "react-router";

const friendsPromise = fetch(
  `${import.meta.env.BASE_URL}friendsData.json`,
).then((res) => res.json());

const AllFriends = () => {
  const friends = use(friendsPromise);

  return (
    <div className="my-12 container mx-auto  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl ">
      {friends.map((friend) => {
        return (
          <Link
            to={`/friendDetails/${friend.id}`}
            className="bg-white rounded-2xl shadow-md p-6 text-center h-full w-full flex flex-col"
          >
            <img
              src={`${import.meta.env.BASE_URL}${friend.picture.replace(/^\//, "")}`}
              alt={friend.name}
              className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
            />

            <h3 className="font-bold text-lg text-slate-900">{friend.name}</h3>

            <p className="text-sm text-slate-400 mt-1">
              {friend.days_since_contact}d ago
            </p>

            <div className="flex justify-center gap-2 flex-wrap mt-4">
              {friend.tags.map((tag) => (
                <span
                  key={tag}
                  className="badge bg-green-100 text-green-700 border-none px-3 py-3 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>

            {friend.status === "Overdue" && (
              <div className="mt-auto pt-4 mx-auto">
                <span className="badge bg-red-500 text-white border-none px-4 py-3">
                  Overdue
                </span>
              </div>
            )}
            {friend.status === "Almost-Due" && (
              <div className="mt-auto pt-4 mx-auto">
                <span className="badge bg-gray-500 text-white border-none px-4 py-3">
                  Almost-Due
                </span>
              </div>
            )}
            {friend.status === "On-Track" && (
              <div className="mt-auto pt-4 mx-auto">
                <span className="badge bg-green-500 text-white border-none px-4 py-3">
                  On-Track
                </span>
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
};
const AllFriendsWithLoading = () => {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-[400px]">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      }
    >
      <AllFriends />
    </Suspense>
  );
};

export default AllFriendsWithLoading;
