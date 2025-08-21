import type { WasteType, EmissionFactor } from "./types"

export const defaultWasteTypes: WasteType[] = [
  {
    id: "plastic",
    name: "Plastic",
    icon: "♻️",
    color: "#3B82F6", // blue-500
    defaultFactor: 1.8,
    unit: "kg CO₂e/kg",
  },
  {
    id: "ewaste",
    name: "E-waste",
    icon: "📱",
    color: "#8B5CF6", // violet-500
    defaultFactor: 5.3,
    unit: "kg CO₂e/kg",
  },
  {
    id: "organic",
    name: "Organic",
    icon: "🍃",
    color: "#10B981", // emerald-500
    defaultFactor: 0.5,
    unit: "kg CO₂e/kg",
  },
  {
    id: "paper",
    name: "Paper/Cardboard",
    icon: "📄",
    color: "#F59E0B", // amber-500
    defaultFactor: 1.0,
    unit: "kg CO₂e/kg",
  },
  {
    id: "other",
    name: "Other",
    icon: "🗂️",
    color: "#6B7280", // gray-500
    defaultFactor: 0.8,
    unit: "kg CO₂e/kg",
  },
]

export const defaultEmissionFactors: EmissionFactor[] = defaultWasteTypes.map((wasteType) => ({
  wasteTypeId: wasteType.id,
  factor: wasteType.defaultFactor,
  unit: wasteType.unit,
  source: "Default factors - replace with your data source",
}))
