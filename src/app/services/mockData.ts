export interface Log {
  id: string;
  timestamp: Date;
  service: string;
  level: 'info' | 'warn' | 'error' | 'critical';
  message: string;
  latency?: number;
  isAnomaly?: boolean;
}

export interface Service {
  id: string;
  name: string;
  status: 'healthy' | 'degraded' | 'critical';
  errorRate: number;
  latency: number;
}

export interface Incident {
  id: string;
  timestamp: Date;
  rootCause: string;
  confidence: number;
  trigger: string;
  reasoning: string[];
  status: 'active' | 'investigating' | 'resolved';
  suggestedActions: string[];
  affectedServices: string[];
}

export interface Anomaly {
  id: string;
  timestamp: Date;
  type: 'latency_spike' | 'error_spike' | 'unusual_pattern';
  service: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface TimelineData {
  timestamp: Date;
  incidents: number;
  errors: number;
  latency: number;
}

const SERVICES = [
  'auth-service',
  'payment-service',
  'user-service',
  'notification-service',
  'api-gateway',
  'database-cluster'
];

const LOG_MESSAGES = {
  info: [
    'Request processed successfully',
    'Database connection established',
    'Cache hit for user session',
    'API request completed',
    'Health check passed',
    'Background job completed',
    'Configuration loaded',
    'Service started successfully'
  ],
  warn: [
    'High memory usage detected',
    'Slow query detected',
    'Cache miss rate elevated',
    'API rate limit approaching',
    'Disk usage above 70%',
    'Connection pool near capacity'
  ],
  error: [
    'Database connection timeout',
    'Failed to authenticate user',
    'Payment gateway unreachable',
    'Invalid request parameters',
    'Service dependency unavailable',
    'Transaction rollback required',
    'External API rate limit exceeded'
  ],
  critical: [
    'Database cluster unreachable',
    'Payment processing failed',
    'Authentication service down',
    'Data corruption detected',
    'Critical service crash',
    'Security breach attempt detected'
  ]
};

export class MockDataService {
  private static instance: MockDataService;
  private logs: Log[] = [];
  private services: Service[] = [];
  private incidents: Incident[] = [];
  private anomalies: Anomaly[] = [];
  private timeline: TimelineData[] = [];
  private isIncidentActive = false;
  private incidentTimeout: NodeJS.Timeout | null = null;

  private constructor() {
    this.initializeServices();
    this.initializeTimeline();
  }

  static getInstance(): MockDataService {
    if (!MockDataService.instance) {
      MockDataService.instance = new MockDataService();
    }
    return MockDataService.instance;
  }

  private initializeServices() {
    this.services = SERVICES.map(name => ({
      id: name,
      name: name,
      status: 'healthy' as const,
      errorRate: Math.random() * 2,
      latency: 50 + Math.random() * 50
    }));
  }

  private initializeTimeline() {
    const now = new Date();
    this.timeline = [];
    for (let i = 23; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
      this.timeline.push({
        timestamp,
        incidents: Math.floor(Math.random() * 3),
        errors: Math.floor(Math.random() * 20),
        latency: 50 + Math.random() * 30
      });
    }
  }

  generateLog(forceError = false): Log {
    const service = SERVICES[Math.floor(Math.random() * SERVICES.length)];
    let level: Log['level'];
    
    if (forceError) {
      level = Math.random() > 0.5 ? 'error' : 'critical';
    } else if (this.isIncidentActive) {
      const rand = Math.random();
      if (rand < 0.3) level = 'error';
      else if (rand < 0.5) level = 'warn';
      else level = 'info';
    } else {
      const rand = Math.random();
      if (rand < 0.05) level = 'error';
      else if (rand < 0.15) level = 'warn';
      else level = 'info';
    }

    const messages = LOG_MESSAGES[level];
    const message = messages[Math.floor(Math.random() * messages.length)];

    return {
      id: `log-${Date.now()}-${Math.random()}`,
      timestamp: new Date(),
      service,
      level,
      message,
      latency: level === 'error' || level === 'critical' 
        ? 200 + Math.random() * 800 
        : 50 + Math.random() * 150,
      isAnomaly: forceError || (this.isIncidentActive && level !== 'info')
    };
  }

  streamLogs(callback: (log: Log) => void, interval = 1000): () => void {
    const intervalId = setInterval(() => {
      const log = this.generateLog();
      this.logs.unshift(log);
      if (this.logs.length > 500) {
        this.logs.pop();
      }
      callback(log);
    }, interval);

    return () => clearInterval(intervalId);
  }

  getRecentLogs(count = 100): Log[] {
    while (this.logs.length < count) {
      this.logs.push(this.generateLog());
    }
    return this.logs.slice(0, count);
  }

  getServices(): Service[] {
    return this.services;
  }

  updateServices() {
    this.services = this.services.map(service => {
      if (this.isIncidentActive) {
        const isAffected = Math.random() > 0.5;
        return {
          ...service,
          status: isAffected ? (Math.random() > 0.5 ? 'degraded' : 'critical') : service.status,
          errorRate: isAffected ? 15 + Math.random() * 30 : service.errorRate,
          latency: isAffected ? 200 + Math.random() * 500 : service.latency
        };
      } else {
        return {
          ...service,
          status: 'healthy' as const,
          errorRate: Math.random() * 2,
          latency: 50 + Math.random() * 50
        };
      }
    });
  }

  getActiveIncident(): Incident | null {
    return this.incidents.find(i => i.status === 'active') || null;
  }

  getIncidents(): Incident[] {
    return this.incidents;
  }

  getAnomalies(): Anomaly[] {
    return this.anomalies;
  }

  getTimeline(): TimelineData[] {
    return this.timeline;
  }

  simulateIncident(): Promise<Incident> {
    return new Promise((resolve) => {
      this.isIncidentActive = true;
      
      const rootCauseService = SERVICES[Math.floor(Math.random() * SERVICES.length)];
      const affectedServices = SERVICES.filter(() => Math.random() > 0.5);
      
      const incident: Incident = {
        id: `incident-${Date.now()}`,
        timestamp: new Date(),
        rootCause: `${rootCauseService} failure`,
        confidence: 75 + Math.random() * 20,
        trigger: Math.random() > 0.5 ? 'Deployment Event Detected' : 'Traffic Spike Detected',
        reasoning: [
          `${rootCauseService} showed elevated error rates at ${new Date().toLocaleTimeString()}`,
          `Database connection pool exhaustion detected`,
          `Cascade effect to ${affectedServices.slice(0, 2).join(', ')}`,
          `Network latency increased by 340%`,
          `Error correlation pattern matches historical incident #2847`
        ],
        status: 'active',
        suggestedActions: [
          `Scale ${rootCauseService} instances to 5 replicas`,
          'Increase database connection pool size',
          'Enable circuit breaker for downstream services',
          'Implement request throttling',
          'Alert on-call engineer'
        ],
        affectedServices
      };

      this.incidents.unshift(incident);
      
      // Create anomalies
      const anomaly: Anomaly = {
        id: `anomaly-${Date.now()}`,
        timestamp: new Date(),
        type: Math.random() > 0.5 ? 'latency_spike' : 'error_spike',
        service: rootCauseService,
        severity: 'high',
        description: `Unusual activity detected in ${rootCauseService}`
      };
      this.anomalies.unshift(anomaly);

      // Update services
      this.updateServices();

      // Update timeline
      const now = new Date();
      this.timeline.push({
        timestamp: now,
        incidents: 1,
        errors: 45 + Math.floor(Math.random() * 50),
        latency: 200 + Math.random() * 400
      });
      if (this.timeline.length > 24) {
        this.timeline.shift();
      }

      // Generate error logs
      for (let i = 0; i < 10; i++) {
        setTimeout(() => {
          const log = this.generateLog(true);
          this.logs.unshift(log);
        }, i * 200);
      }

      setTimeout(() => resolve(incident), 2000);
    });
  }

  resolveIncident() {
    const activeIncident = this.getActiveIncident();
    if (activeIncident) {
      activeIncident.status = 'resolved';
    }
    this.isIncidentActive = false;
    this.updateServices();
  }

  resetSystem() {
    this.isIncidentActive = false;
    this.incidents = [];
    this.anomalies = [];
    this.logs = [];
    this.initializeServices();
    this.initializeTimeline();
    if (this.incidentTimeout) {
      clearTimeout(this.incidentTimeout);
    }
  }

  getStats() {
    const activeIncidents = this.incidents.filter(i => i.status === 'active').length;
    const recentLogs = this.logs.slice(0, 100);
    const errorLogs = recentLogs.filter(l => l.level === 'error' || l.level === 'critical');
    const avgLatency = recentLogs.reduce((sum, log) => sum + (log.latency || 0), 0) / recentLogs.length || 0;
    const mttr = this.incidents.filter(i => i.status === 'resolved').length > 0 ? '12m 34s' : 'N/A';
    const anomalies24h = this.anomalies.filter(a => {
      const hoursDiff = (Date.now() - a.timestamp.getTime()) / (1000 * 60 * 60);
      return hoursDiff <= 24;
    }).length;
    
    return {
      activeIncidents,
      mttr,
      anomalies24h,
      healthyServices: this.services.filter(s => s.status === 'healthy').length,
      totalServices: this.services.length,
      errorRate: errorLogs.length / recentLogs.length * 100 || 0,
      avgLatency: Math.round(avgLatency)
    };
  }
}

export const mockDataService = MockDataService.getInstance();
