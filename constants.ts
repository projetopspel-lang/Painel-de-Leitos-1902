
import { Bed, BedStatus, SectorType, PatientAcuity } from './types';

export const MOCK_BEDS: Bed[] = [
  { id: '1', number: '101', status: BedStatus.OCCUPIED, sector: SectorType.ICU, patientName: 'João Silva', acuity: PatientAcuity.CRITICAL, admissionDate: '2023-10-20' },
  { id: '2', number: '102', status: BedStatus.OCCUPIED, sector: SectorType.ICU, patientName: 'Maria Oliveira', acuity: PatientAcuity.OBSERVATION, admissionDate: '2023-10-22' },
  { id: '3', number: '103', status: BedStatus.AVAILABLE, sector: SectorType.ICU },
  { id: '4', number: '104', status: BedStatus.CLEANING, sector: SectorType.ICU, lastCleaned: '2023-10-25 08:30' },
  { id: '5', number: '201', status: BedStatus.OCCUPIED, sector: SectorType.WARD, patientName: 'Carlos Santos', acuity: PatientAcuity.STABLE, admissionDate: '2023-10-15' },
  { id: '6', number: '202', status: BedStatus.AVAILABLE, sector: SectorType.WARD },
  { id: '7', number: '203', status: BedStatus.OCCUPIED, sector: SectorType.WARD, patientName: 'Ana Souza', acuity: PatientAcuity.STABLE, admissionDate: '2023-10-18' },
  { id: '8', number: '204', status: BedStatus.MAINTENANCE, sector: SectorType.WARD },
  { id: '9', number: '205', status: BedStatus.AVAILABLE, sector: SectorType.WARD },
  { id: '10', number: 'E-01', status: BedStatus.OCCUPIED, sector: SectorType.EMERGENCY, patientName: 'Roberto Lima', acuity: PatientAcuity.CRITICAL, admissionDate: '2023-10-25' },
  { id: '11', number: 'E-02', status: BedStatus.OCCUPIED, sector: SectorType.EMERGENCY, patientName: 'Francisca Costa', acuity: PatientAcuity.OBSERVATION, admissionDate: '2023-10-25' },
  { id: '12', number: 'E-03', status: BedStatus.AVAILABLE, sector: SectorType.EMERGENCY },
  { id: '13', number: 'S-01', status: BedStatus.RESERVED, sector: SectorType.SURGERY },
  { id: '14', number: 'S-02', status: BedStatus.CLEANING, sector: SectorType.SURGERY },
  { id: '15', number: '105', status: BedStatus.AVAILABLE, sector: SectorType.ICU },
  { id: '16', number: '206', status: BedStatus.OCCUPIED, sector: SectorType.WARD, patientName: 'Luiz Pereira', acuity: PatientAcuity.STABLE, admissionDate: '2023-10-21' },
];

export const STATUS_COLORS = {
  [BedStatus.OCCUPIED]: 'bg-blue-500',
  [BedStatus.AVAILABLE]: 'bg-emerald-500',
  [BedStatus.CLEANING]: 'bg-amber-500',
  [BedStatus.MAINTENANCE]: 'bg-slate-500',
  [BedStatus.RESERVED]: 'bg-indigo-500',
};

export const ACUITY_COLORS = {
  [PatientAcuity.CRITICAL]: 'text-red-600 font-bold',
  [PatientAcuity.OBSERVATION]: 'text-amber-600 font-semibold',
  [PatientAcuity.STABLE]: 'text-emerald-600',
  [PatientAcuity.NONE]: 'text-slate-400',
};
