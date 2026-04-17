import { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, RotateCcw, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { mockDataService } from '../services/mockData';
import { useNavigate } from 'react-router';

export const Simulator = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationComplete, setSimulationComplete] = useState(false);
  const [incidentDetails, setIncidentDetails] = useState<any>(null);
  const navigate = useNavigate();

  const handleSimulateIncident = async () => {
    setIsSimulating(true);
    setSimulationComplete(false);
    
    const incident = await mockDataService.simulateIncident();
    
    setIncidentDetails(incident);
    setIsSimulating(false);
    setSimulationComplete(true);

    // Auto-resolve after 30 seconds
    setTimeout(() => {
      mockDataService.resolveIncident();
    }, 30000);
  };

  const handleReset = () => {
    mockDataService.resetSystem();
    setSimulationComplete(false);
    setIncidentDetails(null);
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Incident Simulator</h2>
        <p className="text-gray-600">Simulate incidents to test the AI detection system</p>
      </motion.div>

      {/* Main Simulator Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="rounded-xl border-2 border-gray-200 bg-white p-8 shadow-xl">
          {/* Status Display */}
          <div className="text-center mb-8">
            {isSimulating ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-16 w-16 text-red-500 animate-spin" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Generating Incident...</h3>
                  <p className="text-gray-600">Analyzing systems and creating anomalies</p>
                </div>
              </div>
            ) : simulationComplete ? (
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                >
                  <AlertTriangle className="h-16 w-16 text-red-500" />
                </motion.div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Incident Active</h3>
                  <p className="text-gray-600">AI has detected and analyzed the incident</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <CheckCircle2 className="h-16 w-16 text-green-500" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">System Ready</h3>
                  <p className="text-gray-600">Click below to simulate an incident</p>
                </div>
              </div>
            )}
          </div>

          {/* Incident Details */}
          {simulationComplete && incidentDetails && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 rounded-lg border-2 border-red-200 bg-red-50 p-6"
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Incident Details</h4>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Root Cause</p>
                    <p className="text-gray-900 font-medium">{incidentDetails.rootCause}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Confidence</p>
                    <p className="text-gray-900 font-medium">{incidentDetails.confidence.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Trigger</p>
                    <p className="text-gray-900 font-medium">{incidentDetails.trigger}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Affected Services</p>
                    <p className="text-gray-900 font-medium">{incidentDetails.affectedServices.length}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleSimulateIncident}
              disabled={isSimulating || simulationComplete}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl disabled:shadow-none"
            >
              <Zap className="h-5 w-5" />
              Simulate Incident
            </button>

            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gray-100 hover:bg-gray-200 border-2 border-gray-200 hover:border-gray-300 text-gray-900 font-semibold rounded-lg transition-all"
            >
              <RotateCcw className="h-5 w-5" />
              Reset System
            </button>
          </div>

          {simulationComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-center"
            >
              <button
                onClick={() => navigate('/')}
                className="text-red-600 hover:text-red-700 underline transition-colors font-medium"
              >
                View incident on Dashboard →
              </button>
            </motion.div>
          )}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-lg border-2 border-gray-200 bg-white p-4 shadow-lg"
          >
            <h4 className="text-sm font-semibold text-gray-900 mb-2">What Happens</h4>
            <p className="text-sm text-gray-700">
              Error logs and latency spikes are generated across services, triggering the AI detection system.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-lg border-2 border-gray-200 bg-white p-4 shadow-lg"
          >
            <h4 className="text-sm font-semibold text-gray-900 mb-2">AI Analysis</h4>
            <p className="text-sm text-gray-700">
              The system identifies root causes, calculates confidence scores, and suggests remediation actions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-lg border-2 border-gray-200 bg-white p-4 shadow-lg"
          >
            <h4 className="text-sm font-semibold text-gray-900 mb-2">Auto-Resolution</h4>
            <p className="text-sm text-gray-700">
              Incidents automatically resolve after 30 seconds. Use the reset button to clear all data.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
