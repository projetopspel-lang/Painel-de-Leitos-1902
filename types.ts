
export enum BedStatus {
  OCCUPIED = 'Ocupado',
  AVAILABLE = 'Disponível',
  CLEANING = 'Em Limpeza',
  MAINTENANCE = 'Manutenção',
  RESERVED = 'Reservado'
}

export enum PatientAcuity {
  STABLE = 'Estável',
  OBSERVATION = 'Observação',
  CRITICAL = 'Crítico',
  NONE = 'N/A'
}

export enum SectorType {
  ICU = 'UTI',
  WARD = 'Enfermaria',
  EMERGENCY = 'Emergência',
  SURGERY = 'Centro Cirúrgico'
}

export interface Bed {
  id: string;
  number: string;
  status: BedStatus;
  sector: SectorType;
  patientName?: string;
  acuity?: PatientAcuity;
  admissionDate?: string;
  lastCleaned?: string;
  notes?: string;
}

export interface SectorSummary {
  name: SectorType;
  total: number;
  occupied: number;
  available: number;
  cleaning: number;
}
