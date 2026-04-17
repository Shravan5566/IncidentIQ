import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { LogExplorer } from "./pages/LogExplorer";
import { Simulator } from "./pages/Simulator";
import { CodeAnalysis } from "./pages/CodeAnalysis";
import { Header } from "./components/Header";
import { ParticleCanvas } from "./components/ui/ParticleCanvas";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Particle Background */}
      <div className="fixed inset-0 opacity-10">
        <ParticleCanvas maxParticles={600} particleSizeMin={1} particleSizeMax={2} speedScale={1} />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <Header />
        <main className="pt-20 pb-12">
          {children}
        </main>
      </div>
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout><Dashboard /></Layout>,
  },
  {
    path: "/logs",
    element: <Layout><LogExplorer /></Layout>,
  },
  {
    path: "/code-analysis",
    element: <Layout><CodeAnalysis /></Layout>,
  },
  {
    path: "/simulator",
    element: <Layout><Simulator /></Layout>,
  },
  {
    path: "*",
    element: <Layout>
      <div className="container mx-auto px-6 py-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">404 - Page Not Found</h2>
        <p className="text-gray-600">The page you're looking for doesn't exist.</p>
      </div>
    </Layout>,
  },
]);