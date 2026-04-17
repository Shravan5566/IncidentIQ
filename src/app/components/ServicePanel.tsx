import { motion } from 'motion/react';
import { Service } from '../services/mockData';
import { Circle } from 'lucide-react';

interface ServicePanelProps {
  services: Service[];
}

export const ServicePanel = ({ services }: ServicePanelProps) => {
  const getStatusColor = (status: Service['status']) => {
    switch (status) {
      case 'healthy': return 'text-green-600';
      case 'degraded': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
    }
  };

  const getStatusBadge = (status: Service['status']) => {
    switch (status) {
      case 'healthy': return 'bg-green-50 text-green-700 border-green-200';
      case 'degraded': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'critical': return 'bg-red-50 text-red-700 border-red-200';
    }
  };

  return (
    <div className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-lg">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Services Health</h3>
      <div className="space-y-3">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-lg border border-gray-200 bg-gray-50 p-4 transition-all hover:border-red-200 hover:bg-white hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Circle className={`h-3 w-3 fill-current ${getStatusColor(service.status)}`} />
                <span className="text-sm font-medium text-gray-900">{service.name}</span>
              </div>
              <span className={`rounded-full border px-2 py-1 text-xs font-medium uppercase ${getStatusBadge(service.status)}`}>
                {service.status}
              </span>
            </div>
            
            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500">Error Rate</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">{service.errorRate.toFixed(2)}%</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Latency</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">{Math.round(service.latency)}ms</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};