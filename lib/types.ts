export interface WasteType {
  id: string
  name: string
  icon: string
  color: string
  defaultFactor: number
  unit: string
}

export interface UserInput {
  date?: string
  location?: string
  weights: Record<string, number>
}

export interface CalculationResult {
  total: number
  breakdown: Array<{
    id: string
    name: string
    weight: number
    factor: number
    co2Saved: number // renamed from 'saved' to 'co2Saved' for clarity
    color: string
  }>
  timestamp: string
  locale: string
  userInput?: UserInput // added userInput field to store original input data
}

export interface EmissionFactor {
  wasteTypeId: string
  factor: number
  unit: string
  source?: string
}

export interface CalculatorConfig {
  wasteTypes: WasteType[]
  emissionFactors: EmissionFactor[]
  rounding: number
  brand: {
    name: string
    logo?: string
    colors: {
      primary: string
      secondary: string
    }
  }
}
