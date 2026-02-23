
export interface Milestone {
  id: string;
  name: string;
  altitude: number;
  status: 'READY' | 'WARNING' | 'CRITICAL' | 'LOCKED';
  description: string;
  telemetry?: TelemetryPoint[];
  details?: string;
}

export interface TelemetryPoint {
  label: string;
  value: string | number;
}

export interface MissionLog {
  timestamp: string;
  message: string;
  type: 'info' | 'alert' | 'success';
}
