
import { Milestone } from './types';

export const MOUNTAIN_STAGES: Milestone[] = [
  {
    id: 'peak',
    name: 'ZONE 4: THE PEAK',
    altitude: 8848,
    status: 'CRITICAL',
    description: 'ATMOSPHERIC PRESSURE: 337 MBAR. SYSTEM FLICKER ACTIVE. COGNITIVE DRIFT: 88%.',
    details: 'CRITICAL ERROR: Hypoxia. Visual processing failing. Stay stationary to recalibrate sensors.'
  },
  {
    id: 'deathzone',
    name: 'ZONE 3: DEATH ZONE',
    altitude: 7000,
    status: 'CRITICAL',
    description: 'OXYGEN SATURATION CRITICAL. MOTOR CONTROL DEGRADATION DETECTED.',
    telemetry: [
      { label: 'O2 SAT', value: '28%' },
      { label: 'PULSE', value: '182 BPM' }
    ],
    details: 'Input latency measured at 300ms. Sensory vibration detected. Minimize movement.'
  },
  {
    id: 'transition',
    name: 'ZONE 2: THIN AIR',
    altitude: 4000,
    status: 'WARNING',
    description: 'ATMOSPHERIC HAZE INITIALIZED. BACKGROUND PULSE DETECTED.',
    telemetry: [
      { label: 'O2 SAT', value: '72%' },
      { label: 'TEMP', value: '-35ºC' }
    ],
    details: 'Vision softening in peripheral sectors. Interface integrity holding at 82%.'
  },
  {
    id: 'base',
    name: 'ZONE 1: BASE CAMP',
    altitude: 0,
    status: 'READY',
    description: 'SYSTEMS NOMINAL. POINT ZERO CALIBRATION COMPLETE. VISIBILITY: 100%.',
    details: 'Initial diagnostics successful. All modules responding at zero latency. Ascent authorized.'
  }
];

export const COORDINATES = "27.9881° N, 86.9250° E";
