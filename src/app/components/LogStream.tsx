import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Log } from '../services/mockData';
import { AlertCircle, Info, AlertTriangle, XCircle } from 'lucide-react';

interface LogStreamProps {
  logs: Log[];
  maxLogs?: number;
  showFilters?: boolean;
}

export const LogStream = ({ logs, maxLogs = 50 }: LogStreamProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [logs]);

  const getLevelIcon = (level: Log['level']) => {
    switch (level) {
      case 'info': return <Info className="h-4 w-4 text-blue-500" />;
      case 'warn': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'error': return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'critical': return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getLevelColor = (level: Log['level']) => {
    switch (level) {
      case 'info': return 'border-blue-200 bg-blue-50';
      case 'warn': return 'border-yellow-200 bg-yellow-50';
      case 'error': return 'border-orange-200 bg-orange-50';
      case 'critical': return 'border-red-200 bg-red-50';
    }
  };

  const displayLogs = logs.slice(0, maxLogs);

  return (
    <div 
      ref={containerRef}
      className="max-h-[600px] overflow-y-auto space-y-2 pr-2 custom-scrollbar"
    >
      <AnimatePresence mode="popLayout">
        {displayLogs.map((log, index) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`rounded-lg border-2 p-3 ${getLevelColor(log.level)} ${
              log.isAnomaly ? 'shadow-lg ring-2 ring-red-300 animate-pulse' : 'shadow-sm'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                {getLevelIcon(log.level)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs font-mono text-gray-600">
                    {log.timestamp.toLocaleTimeString()}
                  </span>
                  <span className="rounded bg-white/70 px-2 py-0.5 text-xs text-gray-700 border border-gray-300">
                    {log.service}
                  </span>
                  <span className="rounded bg-white/70 px-2 py-0.5 text-xs text-gray-700 border border-gray-300 uppercase">
                    {log.level}
                  </span>
                  {log.isAnomaly && (
                    <span className="rounded bg-red-100 px-2 py-0.5 text-xs text-red-700 border border-red-300 font-semibold">
                      ANOMALY
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-gray-900">{log.message}</p>
                
                {log.latency && (
                  <p className="mt-1 text-xs text-gray-600">
                    Latency: <span className={log.latency > 200 ? 'text-red-600 font-semibold' : 'text-gray-700'}>
                      {Math.round(log.latency)}ms
                    </span>
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
