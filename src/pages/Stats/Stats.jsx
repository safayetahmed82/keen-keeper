import React, { useContext } from "react";
import { PieChart, Pie, Tooltip, Cell } from "recharts";
import { FriendContext } from "../../context/FriendContext";

const Stats = () => {
  const { contact } = useContext(FriendContext);
  const callCount = contact.filter((item) => item.type === "Call").length;
  const textCount = contact.filter((item) => item.type === "Text").length;
  const videoCount = contact.filter((item) => item.type === "Video").length;

  const data = [
    { name: "Call", value: callCount, color: "#3b82f6" },
    { name: "Text", value: textCount, color: "#22c55e" },
    { name: "Video", value: videoCount, color: "#f97316" },
  ];

  return (
    <div className="mt-10 flex justify-center">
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
    </div>
  );
};

export default Stats;
