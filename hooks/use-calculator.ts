"use client"

import { useState, useCallback, useEffect } from "react"
import type { UserInput, CalculationResult } from "@/lib/types"
import { calculateCO2Savings } from "@/lib/calculations"
import { defaultWasteTypes, defaultEmissionFactors } from "@/lib/emission-factors"

interface CalculatorState {
  input: UserInput | null
  result: CalculationResult | null
  isCalculating: boolean
  error: string | null
}

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    input: null,
    result: null,
    isCalculating: false,
    error: null,
  })

  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)

    // Load saved input from localStorage only after client hydration
    try {
      const saved = localStorage.getItem("calculator-input")
      if (saved) {
        const parsedInput = JSON.parse(saved) as UserInput
        setState((prev) => ({ ...prev, input: parsedInput }))
      }
    } catch (error) {
      console.warn("Failed to load saved calculator input:", error)
    }
  }, [])

  const calculate = useCallback(
    async (input: UserInput) => {
      setState((prev) => ({ ...prev, isCalculating: true, error: null }))

      try {
        if (!input || !input.weights || typeof input.weights !== "object") {
          throw new Error("Invalid input data provided")
        }

        if (isClient && typeof window !== "undefined") {
          localStorage.setItem("calculator-input", JSON.stringify(input))
        }

        // Simulate async calculation (in real app, this might be an API call)
        await new Promise((resolve) => setTimeout(resolve, 500))

        if (!defaultWasteTypes || !defaultEmissionFactors) {
          throw new Error("Required calculation data is not available")
        }

        const result = calculateCO2Savings(input, defaultWasteTypes, defaultEmissionFactors)

        setState((prev) => ({
          ...prev,
          input,
          result,
          isCalculating: false,
        }))
      } catch (error) {
        console.error("Calculation error:", error)
        setState((prev) => ({
          ...prev,
          error: error instanceof Error ? error.message : "Calculation failed",
          isCalculating: false,
        }))
      }
    },
    [isClient],
  )

  const reset = useCallback(() => {
    if (isClient && typeof window !== "undefined") {
      try {
        localStorage.removeItem("calculator-input")
      } catch (error) {
        console.warn("Failed to clear localStorage:", error)
      }
    }
    setState({
      input: null,
      result: null,
      isCalculating: false,
      error: null,
    })
  }, [isClient])

  return {
    ...state,
    calculate,
    reset,
    isClient, // Expose isClient for components to use
  }
}
