import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, FolderGit2, FileCode, CheckCircle2, AlertCircle, Loader2, Github, GitBranch, Star, Activity, TrendingUp, Shield } from 'lucide-react';

interface AnalysisResult {
  fileName: string;
  fileSize: number;
  linesOfCode: number;
  complexity: 'low' | 'medium' | 'high';
  securityScore: number;
  qualityScore: number;
  issues: {
    type: 'error' | 'warning' | 'info';
    message: string;
    line?: number;
  }[];
  recommendations: string[];
}

export const CodeAnalysis = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [repoUrl, setRepoUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFiles(files);
    }
  };

  const handleFiles = (files: File[]) => {
    const codeFiles = files.filter(file => 
      file.name.endsWith('.js') || 
      file.name.endsWith('.ts') || 
      file.name.endsWith('.tsx') || 
      file.name.endsWith('.jsx') ||
      file.name.endsWith('.py') ||
      file.name.endsWith('.java') ||
      file.name.endsWith('.cpp') ||
      file.name.endsWith('.go')
    );
    setUploadedFiles(prev => [...prev, ...codeFiles]);
  };

  const analyzeCode = async () => {
    setAnalyzing(true);
    
    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const results: AnalysisResult[] = uploadedFiles.map(file => {
      const complexity = ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as 'low' | 'medium' | 'high';
      const securityScore = 70 + Math.random() * 30;
      const qualityScore = 65 + Math.random() * 35;
      
      return {
        fileName: file.name,
        fileSize: file.size,
        linesOfCode: Math.floor(50 + Math.random() * 500),
        complexity,
        securityScore,
        qualityScore,
        issues: [
          { type: 'warning', message: 'Unused variable detected', line: Math.floor(Math.random() * 100) },
          { type: 'info', message: 'Consider using async/await pattern', line: Math.floor(Math.random() * 100) },
          complexity === 'high' ? { type: 'error', message: 'Function complexity too high', line: Math.floor(Math.random() * 100) } : null,
        ].filter(Boolean) as AnalysisResult['issues'],
        recommendations: [
          'Reduce cyclomatic complexity in main functions',
          'Add error handling for edge cases',
          'Implement input validation',
          'Add unit tests for critical paths'
        ]
      };
    });
    
    setAnalysisResults(results);
    setAnalyzing(false);
  };

  const analyzeRepository = async () => {
    if (!repoUrl) return;
    
    setAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock repository analysis
    const mockRepoResults: AnalysisResult[] = [
      {
        fileName: 'src/index.ts',
        fileSize: 4567,
        linesOfCode: 234,
        complexity: 'medium',
        securityScore: 85,
        qualityScore: 88,
        issues: [
          { type: 'warning', message: 'Potential memory leak detected', line: 45 },
          { type: 'info', message: 'Consider refactoring this function', line: 78 }
        ],
        recommendations: [
          'Implement proper cleanup in useEffect hooks',
          'Add TypeScript strict mode',
          'Increase test coverage to 80%'
        ]
      },
      {
        fileName: 'src/utils/helpers.ts',
        fileSize: 2345,
        linesOfCode: 156,
        complexity: 'low',
        securityScore: 92,
        qualityScore: 90,
        issues: [
          { type: 'info', message: 'Well-structured code', line: 0 }
        ],
        recommendations: [
          'Add JSDoc comments for better documentation',
          'Consider adding edge case tests'
        ]
      }
    ];
    
    setAnalysisResults(mockRepoResults);
    setAnalyzing(false);
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case 'error': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'warning': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'info': return <CheckCircle2 className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="container mx-auto px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Code Analysis</h2>
        <p className="text-gray-600">Upload your code or connect a repository for AI-powered analysis</p>
      </motion.div>

      {/* Upload Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* File Upload */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border-2 border-gray-200 shadow-lg overflow-hidden"
        >
          <div className="bg-gradient-to-r from-red-500 to-pink-500 p-4">
            <div className="flex items-center gap-3 text-white">
              <Upload className="h-6 w-6" />
              <h3 className="text-lg font-semibold">Upload Files</h3>
            </div>
          </div>

          <div className="p-6">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${
                isDragging 
                  ? 'border-red-500 bg-red-50' 
                  : 'border-gray-300 hover:border-red-400 hover:bg-gray-50'
              }`}
            >
              <FolderGit2 className={`h-12 w-12 mx-auto mb-4 ${isDragging ? 'text-red-500' : 'text-gray-400'}`} />
              <p className="text-gray-700 font-medium mb-2">
                {isDragging ? 'Drop files here' : 'Drag & drop files here'}
              </p>
              <p className="text-sm text-gray-500 mb-4">or click to browse</p>
              <p className="text-xs text-gray-400">
                Supports: .js, .ts, .tsx, .jsx, .py, .java, .cpp, .go
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".js,.ts,.tsx,.jsx,.py,.java,.cpp,.go"
              onChange={handleFileInput}
              className="hidden"
            />

            {uploadedFiles.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Uploaded Files ({uploadedFiles.length})</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <FileCode className="h-4 w-4 text-gray-500" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                        <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={analyzeCode}
              disabled={uploadedFiles.length === 0 || analyzing}
              className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all shadow-lg disabled:shadow-none flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Activity className="h-5 w-5" />
                  Analyze Code
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Repository Upload */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border-2 border-gray-200 shadow-lg overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4">
            <div className="flex items-center gap-3 text-white">
              <Github className="h-6 w-6" />
              <h3 className="text-lg font-semibold">Connect Repository</h3>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Repository URL
                </label>
                <input
                  type="text"
                  placeholder="https://github.com/username/repository"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Branch
                  </label>
                  <div className="relative">
                    <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="main"
                      className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Access Token
                  </label>
                  <input
                    type="password"
                    placeholder="Optional"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <Star className="h-5 w-5 text-blue-600 mb-2" />
                <p className="text-2xl font-bold text-blue-600">4.2K</p>
                <p className="text-xs text-blue-600">Stars</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <GitBranch className="h-5 w-5 text-green-600 mb-2" />
                <p className="text-2xl font-bold text-green-600">12</p>
                <p className="text-xs text-green-600">Branches</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <FileCode className="h-5 w-5 text-purple-600 mb-2" />
                <p className="text-2xl font-bold text-purple-600">234</p>
                <p className="text-xs text-purple-600">Files</p>
              </div>
            </div>

            <button
              onClick={analyzeRepository}
              disabled={!repoUrl || analyzing}
              className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-lg transition-all shadow-lg disabled:shadow-none flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Analyzing Repository...
                </>
              ) : (
                <>
                  <Activity className="h-5 w-5" />
                  Analyze Repository
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Analysis Results */}
      <AnimatePresence>
        {analysisResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">Analysis Results</h3>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm font-semibold text-green-600">Analysis Complete</span>
              </div>
            </div>

            {analysisResults.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border-2 border-gray-200 shadow-lg overflow-hidden"
              >
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileCode className="h-5 w-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">{result.fileName}</h4>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getComplexityColor(result.complexity)}`}>
                      {result.complexity.toUpperCase()} COMPLEXITY
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Lines of Code</p>
                      <p className="text-2xl font-bold text-gray-900">{result.linesOfCode}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">File Size</p>
                      <p className="text-2xl font-bold text-gray-900">{(result.fileSize / 1024).toFixed(1)}KB</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <div className="flex items-center gap-2 mb-1">
                        <Shield className="h-4 w-4 text-green-600" />
                        <p className="text-sm text-green-600">Security Score</p>
                      </div>
                      <p className="text-2xl font-bold text-green-600">{result.securityScore.toFixed(0)}%</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-blue-600" />
                        <p className="text-sm text-blue-600">Quality Score</p>
                      </div>
                      <p className="text-2xl font-bold text-blue-600">{result.qualityScore.toFixed(0)}%</p>
                    </div>
                  </div>

                  {/* Issues */}
                  <div className="mb-6">
                    <h5 className="font-semibold text-gray-900 mb-3">Issues Found ({result.issues.length})</h5>
                    <div className="space-y-2">
                      {result.issues.map((issue, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                          {getIssueIcon(issue.type)}
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{issue.message}</p>
                            {issue.line && <p className="text-xs text-gray-500 mt-1">Line {issue.line}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-3">AI Recommendations</h5>
                    <div className="space-y-2">
                      {result.recommendations.map((rec, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5" />
                          <p className="text-sm text-blue-900">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
