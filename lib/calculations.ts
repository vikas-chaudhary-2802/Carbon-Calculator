import type { WasteType, UserInput, CalculationResult, EmissionFactor } from "./types"
import { defaultWasteTypes, defaultEmissionFactors } from "./emission-factors"

export function calculateCO2Savings(
  input: UserInput,
  wasteTypes?: WasteType[],
  emissionFactors?: EmissionFactor[],
): CalculationResult {
  const actualWasteTypes = wasteTypes || defaultWasteTypes
  const actualEmissionFactors = emissionFactors || defaultEmissionFactors

  if (!actualWasteTypes || !Array.isArray(actualWasteTypes) || actualWasteTypes.length === 0) {
    throw new Error("Invalid waste types data")
  }

  if (!actualEmissionFactors || !Array.isArray(actualEmissionFactors)) {
    throw new Error("Invalid emission factors data")
  }

  if (!input || !input.weights) {
    throw new Error("Invalid input data")
  }

  const breakdown = actualWasteTypes
    .map((wasteType) => {
      const weight = input.weights[wasteType.id] || 0
      const factor =
        actualEmissionFactors.find((f) => f.wasteTypeId === wasteType.id)?.factor || wasteType.defaultFactor
      const saved = weight * factor

      return {
        id: wasteType.id,
        name: wasteType.name,
        weight: Number(weight.toFixed(2)),
        factor: Number(factor.toFixed(2)),
        co2Saved: Number(saved.toFixed(2)), // renamed from 'saved' to 'co2Saved' for clarity
        color: wasteType.color,
      }
    })
    .filter((item) => item.weight > 0)

  const total = breakdown.reduce((sum, item) => sum + item.co2Saved, 0) // updated to use co2Saved

  return {
    total: Number(total.toFixed(2)),
    breakdown,
    timestamp: new Date().toISOString(),
    locale: "en",
    userInput: input, // added userInput to store original input data for PDF generation
  }
}

export function formatCO2Amount(amount: number): string {
  if (amount < 1) {
    return `${(amount * 1000).toFixed(0)}g`
  }
  return `${amount.toFixed(2)}kg`
}

export function getImpactEquivalents(co2Saved: number) {
  return {
    treesPlanted: Math.round(co2Saved / 21.77), // Average tree absorbs ~21.77kg CO2/year
    kmDriven: Math.round(co2Saved / 0.12), // Average car emits ~0.12kg CO2/km
    phoneCharges: Math.round(co2Saved / 0.0084), // Phone charge ~8.4g CO2
    lightBulbHours: Math.round(co2Saved / 0.0006), // LED bulb ~0.6g CO2/hour
  }
}
