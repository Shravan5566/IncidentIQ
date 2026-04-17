import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Clock, TrendingUp, Server } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { ServicePanel } from '../components/ServicePanel';
import { IncidentTimeline } from '../components/IncidentTimeline';
import { AIReasoningPanel } from '../components/AIReasoningPanel';
import { mockDataService, Service, Incident, TimelineData } from '../services/mockData';

export const Dashboard = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [incident, setIncident] = useState<Incident | null>(null);
  const [timeline, setTimeline] = useState<TimelineData[]>([]);
  const [stats, setStats] = useState({
    activeIncidents: 0,
    mttr: 'N/A',
    anomalies24h: 0,
    healthyServices: 0,
    totalServices: 0,
    errorRate: 0,
    avgLatency: 0
  });

  useEffect(() => {
    // Initial data load
    setServices(mockDataService.getServices());
    setIncident(mockDataService.getActiveIncident());
    setTimeline(mockDataService.getTimeline());
    setStats(mockDataService.getStats());

    // Update every 3 seconds
    const interval = setInterval(() => {
      setServices(mockDataService.getServices());
      setIncident(mockDataService.getActiveIncident());
      setTimeline(mockDataService.getTimeline());
      setStats(mockDataService.getStats());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-2">System Overview</h2>
        <p className="text-gray-600">Real-time monitoring and AI-powered incident detection</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Active Incidents"
          value={stats.activeIncidents}
          icon={Activity}
          trend={stats.activeIncidents > 0 ? 'up' : 'neutral'}
        />
        <StatCard
          title="Mean Time to Resolve"
          value={stats.mttr}
          icon={Clock}
          subtitle="Average resolution time"
        />
        <StatCard
          title="Anomalies (24h)"
          value={stats.anomalies24h}
          icon={TrendingUp}
          trend={stats.anomalies24h > 5 ? 'up' : stats.anomalies24h > 0 ? 'neutral' : 'down'}
        />
        <StatCard
          title="Services Health"
          value={`${stats.healthyServices}/${stats.totalServices}`}
          icon={Server}
          subtitle="Healthy services"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Services */}
        <div className="lg:col-span-1">
          <ServicePanel services={services} />
        </div>

        {/* Center Column - Timeline */}
        <div className="lg:col-span-2">
          <IncidentTimeline data={timeline} />
        </div>
      </div>

      {/* AI Reasoning Panel */}
      <div className="mt-6">
        <AIReasoningPanel incident={incident} />
      </div>
    </div>
  );
};
