import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from "recharts";
import { motion } from "framer-motion";

interface Competitor {
  name: string;
  rating: number;
  painPointCount: number;
}

interface CompetitorChartProps {
  competitors: Competitor[];
}

export default function CompetitorChart({ competitors }: CompetitorChartProps) {
  const chartData = competitors.map((comp) => ({
    name: comp.name.split(" ")[0],
    rating: comp.rating,
    painPoints: comp.painPointCount,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <motion.div
      className="w-full space-y-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {/* Rating vs Pain Points Scatter */}
      <motion.div variants={itemVariants} className="bg-card rounded-lg p-6 border border-border shadow-sm">
        <h3 className="text-lg font-bold text-primary mb-4">Rating vs Pain Points Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="rating" name="Rating" type="number" domain={[0, 5]} />
            <YAxis dataKey="painPoints" name="Pain Points" type="number" />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
            <Scatter name="Competitors" data={chartData} fill="#0ea5a5" />
          </ScatterChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Rating Comparison Bar Chart */}
      <motion.div variants={itemVariants} className="bg-card rounded-lg p-6 border border-border shadow-sm">
        <h3 className="text-lg font-bold text-primary mb-4">Competitor Ratings</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
            <YAxis domain={[0, 5]} />
            <Tooltip />
            <Bar dataKey="rating" fill="#0ea5a5" radius={[8, 8, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
