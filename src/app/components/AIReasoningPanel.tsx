import { motion } from 'motion/react';
import { Incident } from '../services/mockData';
import { Brain, TrendingUp, Zap, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';

interface AIReasoningPanelProps {
  incident: Incident | null;
}

export const AIReasoningPanel = ({ incident }: AIReasoningPanelProps) => {
  if (!incident) {
    return (
      <div className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-900">Incident Intelligence</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <CheckCircle2 className="h-12 w-12 text-green-500 mb-4" />
          <p className="text-gray-700 font-medium">All systems operational</p>
          <p className="text-sm text-gray-500 mt-2">No active incidents detected</p>
        </div>
      </div>
    );
  }

  const confidenceColor = incident.confidence >= 90 ? 'text-green-600' : 
                           incident.confidence >= 75 ? 'text-yellow-600' : 
                           'text-red-600';

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-xl border-2 border-red-200 bg-gradient-to-br from-red-50 to-pink-50 p-6 shadow-xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <Brain className="h-5 w-5 text-red-600 animate-pulse" />
        <h3 className="text-lg font-semibold text-gray-900">Incident Intelligence</h3>
        <span className="ml-auto rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700 border border-red-200">
          AI-DETECTED
        </span>
      </div>

      {/* Root Cause */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <h4 className="text-sm font-semibold text-gray-900">Probabilistic Root Cause</h4>
        </div>
        <p className="text-gray-900 bg-white rounded-lg p-3 border-2 border-red-200 shadow-sm">{incident.rootCause}</p>
      </div>

      {/* Confidence Score */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-gray-700" />
            <h4 className="text-sm font-semibold text-gray-900">AI Confidence Score</h4>
          </div>
          <span className={`text-lg font-bold ${confidenceColor}`}>
            {incident.confidence.toFixed(1)}%
          </span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${incident.confidence}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-red-500 to-pink-500 rounded-full shadow-lg"
          />
        </div>
      </div>

      {/* Trigger */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="h-4 w-4 text-yellow-600" />
          <h4 className="text-sm font-semibold text-gray-900">Trigger Detected</h4>
        </div>
        <div className="flex items-center gap-2 bg-yellow-50 border-2 border-yellow-200 rounded-lg p-3 shadow-sm">
          <span className="text-sm text-yellow-800 font-medium">{incident.trigger}</span>
        </div>
      </div>

      {/* Reasoning Chain */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Correlation Engine Output</h4>
        <div className="space-y-2">
          {incident.reasoning.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-2 text-sm"
            >
              <ChevronRight className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{step}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Suggested Actions */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-3">Suggested Actions</h4>
        <div className="space-y-2">
          {incident.suggestedActions.map((action, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="w-full text-left px-4 py-2 bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-red-300 rounded-lg text-sm text-gray-800 transition-all shadow-sm hover:shadow-md"
            >
              {index + 1}. {action}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
