import { Link, useLocation } from 'react-router';
import { Activity, Database, Zap, Code } from 'lucide-react';

export const Header = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="figma:asset/Screenshot_2026-04-17_162853.png" 
              alt="IncidentIQ" 
              className="h-10 w-10 drop-shadow-lg"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-900">IncidentIQ</h1>
              <p className="text-xs text-gray-500">by CODE BLOODED</p>
            </div>
          </Link>
          
          <nav className="flex items-center gap-2">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/') 
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Activity className="h-4 w-4" />
              Dashboard
            </Link>
            
            <Link
              to="/logs"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/logs') 
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Database className="h-4 w-4" />
              Log Explorer
            </Link>

            <Link
              to="/code-analysis"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/code-analysis') 
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Code className="h-4 w-4" />
              Code Analysis
            </Link>
            
            <Link
              to="/simulator"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/simulator') 
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Zap className="h-4 w-4" />
              Simulator
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};