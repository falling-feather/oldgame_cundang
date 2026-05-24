export type MealTiming = 'before' | 'after' | 'any' | 'bedtime'
export type TimeSlot = 'morning' | 'noon' | 'evening' | 'bedtime'

export interface Medicine {
  id: string
  name: string
  dosage: string
  frequency: string
  mealTiming: MealTiming
  slots: TimeSlot[]
  startDate: string
  endDate?: string
  doctor?: string
  hospitalVisitId: string
  notes?: string
  enabled: boolean
}

export interface HospitalVisit {
  id: string
  date: string
  hospital?: string
  medicineIds: string[]
}

export interface CheckRecord {
  id: string
  date: string
  medicineId: string
  slot: TimeSlot
}

export interface VerifyRecord {
  id: string
  visitId: string
  medicineId: string
  checked: boolean
}
