
import { motion } from "motion/react";
import {
  RadarChart,
  ResponsiveContainer,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from "recharts";

function CustomTooltip({ active, payload }) {
  if (active && payload?.length) {
    return (
      <div className="bg-[#FFF9EF]/95 backdrop-blur-xl border border-[#F28C28]/30 rounded-lg px-3 py-2 text-[11px] text-[#1B2A4A] shadow-xl">
        <p className="text-[#1B2A4A]/55 mb-0.5">
          {payload[0]?.payload?.skills}
        </p>

        <p className="font-bold text-[#F28C28]">
          {payload[0]?.value}%
        </p>
      </div>
    );
  }

  return null;
}

function RadarCard({ title, data, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2 + index * 0.1 }}
      whileHover={{ y: -4 }}
      className="relative overflow-hidden bg-[#1B2A4A] backdrop-blur-2xl border border-[#EBD5B3]/15 rounded-xl p-3 md:p-4 flex flex-col shadow-[0_8px_32px_rgba(27,42,74,0.15)] hover:border-[#F28C28]/40 hover:shadow-[0_12px_30px_rgba(27,42,74,0.22)] transition-all"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#EBD5B3]/[0.08] via-transparent to-[#F28C28]/[0.04] pointer-events-none" />

      <div className="relative">
        <ResponsiveContainer width="100%" height={180} minWidth={0}>
          <RadarChart data={data} cx="50%" cy="50%" outerRadius="68%">
            <PolarGrid
              stroke="rgba(235,213,179,0.20)"
              gridType="circle"
            />

            <PolarAngleAxis
              dataKey="skills"
              tick={{
                fill: "#EBD5B3",
                fontSize: 9,
                fontWeight: 500,
              }}
            />

            <PolarRadiusAxis
              domain={[0, 100]}
              tick={false}
              axisLine={false}
            />

            <Radar
              name={title}
              dataKey="score"
              stroke={color}
              fill={color}
              fillOpacity={0.22}
              strokeWidth={2}
              dot={{
                r: 2.5,
                fill: "#F28C28",
                stroke: "#F28C28",
                strokeWidth: 1,
              }}
            />

            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>

        <p className="text-[#FFF9EF] font-semibold text-xs text-center mt-2">
          {title}
        </p>
      </div>
    </motion.div>
  );
}

function InterviewGraph({
  technicalData,
  hrData,
  technicalCount,
  hrCount,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
      <RadarCard
        title={`Technical Interviews (${technicalCount})`}
        data={technicalData}
        color="#F28C28"
        index={0}
      />

      <RadarCard
        title={`HR Interviews (${hrCount})`}
        data={hrData}
        color="#EBD5B3"
        index={1}
      />
    </div>
  );
}

export default InterviewGraph;