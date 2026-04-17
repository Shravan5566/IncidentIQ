import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  subtitle?: string;
  glowColor?: string;
}

export const StatCard = ({ title, value, icon: Icon, trend, subtitle }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-xl border-2 border-gray-200 bg-white p-6 shadow-lg transition-all hover:shadow-xl hover:border-red-300"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
          )}
        </div>
        <div className="rounded-lg bg-gradient-to-br from-red-50 to-pink-50 p-3 border border-red-100">
          <Icon className="h-6 w-6 text-red-500" />
        </div>
      </div>
      
      {trend && (
        <div className="mt-4">
          <span className={`text-xs font-semibold ${
            trend === 'up' ? 'text-red-600' : 
            trend === 'down' ? 'text-green-600' : 
            'text-gray-600'
          }`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} 
            {trend === 'up' ? ' Elevated' : trend === 'down' ? ' Improved' : ' Stable'}
          </span>
        </div>
      )}
    </motion.div>
  );
};