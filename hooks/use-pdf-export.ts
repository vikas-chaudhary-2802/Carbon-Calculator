"use client"

import { useState } from "react"
import { generatePDFReport } from "@/lib/pdf-generator"
import type { CalculationResult } from "@/lib/types"

export const usePDFExport = () => {
  const [isExporting, setIsExporting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const exportToPDF = async (result: CalculationResult) => {
    try {
      setIsExporting(true)
      setError(null)

      if (!result) {
        throw new Error("No calculation result provided")
      }

      if (!result.breakdown || !Array.isArray(result.breakdown)) {
        throw new Error("Invalid calculation result structure")
      }

      const wasteData = {
        plastic: result.breakdown.find((item) => item.id === "plastic")?.weight || 0,
        ewaste: result.breakdown.find((item) => item.id === "ewaste")?.weight || 0,
        organic: result.breakdown.find((item) => item.id === "organic")?.weight || 0,
        paper: result.breakdown.find((item) => item.id === "paper")?.weight || 0,
        other: result.breakdown.find((item) => item.id === "other")?.weight || 0,
        date: new Date(result.timestamp).toLocaleDateString(),
        location: result.userInput?.location || "Not specified",
      }

      const totalCO2Saved = result.total || 0

      const breakdownObject: { [key: string]: number } = {}
      result.breakdown.forEach((item) => {
        breakdownObject[item.id] = item.co2Saved
      })

      // Generate PDF
      await generatePDFReport(wasteData, totalCO2Saved, breakdownObject)
    } catch (err) {
      console.error("PDF export error:", err)
      setError(err instanceof Error ? err.message : "Failed to export PDF")
    } finally {
      setIsExporting(false)
    }
  }

  return {
    exportToPDF,
    isExporting,
    error,
  }
}
