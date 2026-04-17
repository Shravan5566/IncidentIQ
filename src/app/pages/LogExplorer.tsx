import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, Play, Pause } from 'lucide-react';
import { LogStream } from '../components/LogStream';
import { mockDataService, Log } from '../services/mockData';

export const LogExplorer = () => {
  const [logs, setLogs] = useState<Log[]>([]);
  const [isStreaming, setIsStreaming] = useState(true);
  const [filterService, setFilterService] = useState<string>('all');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Load initial logs
    setLogs(mockDataService.getRecentLogs(100));

    if (!isStreaming) return;

    // Stream new logs
    const unsubscribe = mockDataService.streamLogs((newLog) => {
      setLogs(prev => [newLog, ...prev].slice(0, 100));
    }, 2000);

    return unsubscribe;
  }, [isStreaming]);

  const services = ['all', 'auth-service', 'payment-service', 'user-service', 'notification-service', 'api-gateway', 'database-cluster'];
  const levels = ['all', 'info', 'warn', 'error', 'critical'];

  const filteredLogs = logs.filter(log => {
    const serviceMatch = filterService === 'all' || log.service === filterService;
    const levelMatch = filterLevel === 'all' || log.level === filterLevel;
    const searchMatch = searchTerm === '' || 
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.service.toLowerCase().includes(searchTerm.toLowerCase());
    
    return serviceMatch && levelMatch && searchMatch;
  });

  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Log Explorer</h2>
        <p className="text-gray-600">Real-time log streaming with anomaly detection</p>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6 rounded-xl border-2 border-gray-200 bg-white p-6 shadow-lg"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-lg pl-10 pr-4 py-2 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-red-300 transition-colors"
              />
            </div>
          </div>

          {/* Service Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              className="bg-gray-50 border-2 border-gray-200 rounded-lg pl-10 pr-8 py-2 text-gray-900 appearance-none cursor-pointer focus:outline-none focus:border-red-300 transition-colors"
            >
              {services.map(service => (
                <option key={service} value={service}>
                  {service === 'all' ? 'All Services' : service}
                </option>
              ))}
            </select>
          </div>

          {/* Level Filter */}
          <div>
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="bg-gray-50 border-2 border-gray-200 rounded-lg px-4 py-2 text-gray-900 appearance-none cursor-pointer focus:outline-none focus:border-red-300 transition-colors"
            >
              {levels.map(level => (
                <option key={level} value={level}>
                  {level === 'all' ? 'All Levels' : level.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* Stream Toggle */}
          <button
            onClick={() => setIsStreaming(!isStreaming)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              isStreaming 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg' 
                : 'bg-gray-100 text-gray-700 border-2 border-gray-200 hover:bg-gray-200'
            }`}
          >
            {isStreaming ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isStreaming ? 'Streaming' : 'Paused'}
          </button>
        </div>

        {/* Stats */}
        <div className="mt-4 flex items-center gap-6 text-sm">
          <div>
            <span className="text-gray-600">Total Logs: </span>
            <span className="text-gray-900 font-semibold">{filteredLogs.length}</span>
          </div>
          <div>
            <span className="text-gray-600">Errors: </span>
            <span className="text-red-600 font-semibold">
              {filteredLogs.filter(l => l.level === 'error' || l.level === 'critical').length}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Anomalies: </span>
            <span className="text-red-600 font-semibold">
              {filteredLogs.filter(l => l.isAnomaly).length}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Log Stream */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-lg"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Live Log Stream</h3>
        <LogStream logs={filteredLogs} maxLogs={50} />
      </motion.div>
    </div>
  );
};
