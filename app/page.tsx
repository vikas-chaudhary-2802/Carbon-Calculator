"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CalculatorForm } from "@/components/calculator-form"
import { ResultsDisplay } from "@/components/results-display"
import { useState } from "react"
import { calculateCO2Savings } from "@/lib/calculations"

export default function HomePage() {
  const [calculationData, setCalculationData] = useState(null)
  const [location, setLocation] = useState("")
  const [isCalculating, setIsCalculating] = useState(false)
  const [error, setError] = useState(null)

  const handleCalculate = (inputData) => {
    setIsCalculating(true)
    setError(null)
    setLocation(inputData.location || "")

    try {
      const result = calculateCO2Savings(inputData)
      setCalculationData(result)
    } catch (err) {
      setError("Calculation failed. Please try again.")
      console.error("Calculation error:", err)
    } finally {
      setIsCalculating(false)
    }
  }

  const handleReset = () => {
    setCalculationData(null)
    setLocation("")
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950">
      <Header />
      <main className="container mx-auto px-4 py-6 md:py-8 space-y-6 md:space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-3 md:space-y-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-green-800 dark:text-green-200 leading-tight">
            Carbon Footprint Calculator
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-green-600 dark:text-green-300 max-w-2xl mx-auto leading-relaxed px-4">
            Estimate CO₂ emissions saved by recycling and waste diversion. Make a positive impact in your community.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:gap-8 xl:grid-cols-2">
          <div className="order-1">
            <CalculatorForm
              onCalculate={handleCalculate}
              isCalculating={isCalculating}
              error={error}
              onReset={handleReset}
            />
          </div>
          <div className="order-2">
            <ResultsDisplay result={calculationData} isCalculating={isCalculating} location={location} />
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="text-center py-8 md:py-12">
          <div className="max-w-2xl mx-auto space-y-4 px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-green-800 dark:text-green-200">
              Ready to Make an Impact?
            </h2>
            <p className="text-green-600 dark:text-green-300">
              Start calculating your environmental impact today and see how your recycling efforts contribute to a
              sustainable future.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-6">
              <button
                className="w-full sm:w-auto px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                Start Calculating
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
