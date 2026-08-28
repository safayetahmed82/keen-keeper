import React, { useContext } from "react";
import { PieChart, Pie, Tooltip, Cell } from "recharts";
import { FriendContext } from "../../context/FriendContext";

const Stats = () => {
  const { contact } = useContext(FriendContext);
  const callCount = contact.filter((item) => item.type === "Call").length;
  const textCount = contact.filter((item) => item.type === "Text").length;
  const videoCount = contact.filter((item) => item.type === "Video").length;

  const data = [
    { name: "Call", value: callCount, color: "#1f4a3d" },
    { name: "Text", value: textCount, color: "#f97316" },
    { name: "Video", value: videoCount, color: "#8b5cf6" },
  ];

  const totalCount = callCount + textCount + videoCount;

  return (
    <>
      <div className="my-10 flex justify-center">
        <h2 className="text-2xl font-bold  text-[#1f4a3d]">Friendship Analytics</h2>
      </div>
      <div className=" rounded rounded-3xl bg-gray-50 container mx-auto max-w-200 space-y-10">
        <div className="flex justify-center pt-5 ">
          {totalCount === 0 ? (
            <div className="flex items-center justify-center text-slate-500 text-sm py-16">
              No Interactios to show yet
            </div>
          ) : (
            <PieChart
              style={{
                width: "100%",
                maxWidth: "200px",
                maxHeight: "60vh",
                aspectRatio: 1,
              }}
              responsive
            >
              <Pie
                data={data}
                innerRadius="80%"
                outerRadius="100%"
                cornerRadius="50%"
                paddingAngle={5}
                dataKey="value"
                isAnimationActive={true}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          )}
        </div>
        <div className=" flex justify-center gap-6 mb-10 pb-5">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: "#f97316" }}
            ></span>
            <span className="text-xs text-slate-600">Text</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: "#1f4a3d" }}
            ></span>
            <span className="text-xs text-slate-600">Call</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: "#8b5cf6" }}
            ></span>
            <span className="text-xs text-slate-600">Video</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Stats;
