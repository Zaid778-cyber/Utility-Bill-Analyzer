import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import "../styles/chart.css";

const Chart = ({ billingHistory, taxBreakdown }) => {
  const COLORS = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8"];

  return (
    <motion.div
      className="chart-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      {/* Line Chart - Units Consumption Trend */}
      <div className="chart-wrapper">
        <h3 className="chart-title">
          📊 Monthly Electricity Consumption Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={billingHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="month" stroke="#999" />
            <YAxis stroke="#999" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1a2e",
                border: "1px solid #16c784",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value) => `${value} Units`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="units"
              stroke="#16c784"
              strokeWidth={3}
              dot={{ fill: "#16c784", r: 6 }}
              activeDot={{ r: 8 }}
              name="Units Consumed"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart - Cost Analysis */}
      <div className="chart-wrapper">
        <h3 className="chart-title">💰 Monthly Cost Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={billingHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="month" stroke="#999" />
            <YAxis stroke="#999" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1a2e",
                border: "1px solid #ff6b6b",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value) => (value ? `PKR ${value}` : "PKR 0")}
            />
            <Legend />
            <Bar
              dataKey="cost"
              fill="#ff6b6b"
              name="Cost (PKR)"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart - Tax Breakdown */}
      <div className="chart-wrapper">
        <h3 className="chart-title">📈 Tax & Surcharge Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={taxBreakdown}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ label, pct }) => `${label}: ${pct}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {taxBreakdown.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1a2e",
                border: "1px solid #4ecdc4",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value) => `PKR ${value}`}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default Chart;
