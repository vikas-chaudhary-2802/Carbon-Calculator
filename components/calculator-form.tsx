"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle, RotateCcw, Calculator } from "lucide-react"
import { defaultWasteTypes } from "@/lib/emission-factors"
import { calculatorInputSchema, type CalculatorInput } from "@/lib/validation"
import type { UserInput } from "@/lib/types"

interface CalculatorFormProps {
  onCalculate?: (input: UserInput) => void
  isCalculating?: boolean
  error?: string | null
  savedInput?: UserInput | null
}

export function CalculatorForm({ onCalculate, isCalculating, error, savedInput }: CalculatorFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    setValue,
    watch,
  } = useForm<CalculatorInput>({
    resolver: zodResolver(calculatorInputSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      location: "",
      weights: {},
    },
  })

  const watchedWeights = watch("weights")

  // Load saved input when available
  useEffect(() => {
    if (savedInput) {
      setValue("date", savedInput.date || new Date().toISOString().split("T")[0])
      setValue("location", savedInput.location || "")
      setValue("weights", savedInput.weights || {})
    }
  }, [savedInput, setValue])

  const onSubmit = (data: CalculatorInput) => {
    const input: UserInput = {
      date: data.date,
      location: data.location,
      weights: data.weights,
    }
    onCalculate?.(input)
  }

  const handleReset = () => {
    reset({
      date: new Date().toISOString().split("T")[0],
      location: "",
      weights: {},
    })
  }

  const hasAnyWeight = Object.values(watchedWeights || {}).some((weight) => weight > 0)

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-green-200 dark:bg-gray-900/80 dark:border-green-800 h-fit">
      <CardHeader>
        <CardTitle className="text-green-800 dark:text-green-200 flex items-center space-x-2">
          <Calculator className="h-5 w-5" />
          <span>Waste Input</span>
        </CardTitle>
        <CardDescription className="text-sm">
          Enter the weight of materials you've recycled or diverted from waste
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm">{error}</AlertDescription>
            </Alert>
          )}

          {/* Date and Location - Enhanced mobile layout */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-medium">
                Date
              </Label>
              <Input
                id="date"
                type="date"
                {...register("date")}
                className="border-green-200 focus:border-green-400 w-full h-12 text-base"
              />
              {errors.date && <p className="text-xs text-red-600">{errors.date.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-sm font-medium">
                Location (Optional)
              </Label>
              <Input
                id="location"
                placeholder="e.g., Community Center"
                {...register("location")}
                className="border-green-200 focus:border-green-400 w-full h-12 text-base"
              />
              {errors.location && <p className="text-xs text-red-600">{errors.location.message}</p>}
            </div>
          </div>

          {/* Waste Types - Enhanced mobile layout */}
          <div className="space-y-4">
            <h3 className="font-semibold text-green-800 dark:text-green-200 text-sm sm:text-base">Waste Types</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {defaultWasteTypes.map((wasteType) => (
                <div key={wasteType.id} className="space-y-2">
                  <Label htmlFor={wasteType.id} className="flex items-center space-x-2 text-sm font-medium">
                    <span className="text-lg flex-shrink-0" role="img" aria-label={wasteType.name}>
                      {wasteType.icon}
                    </span>
                    <span className="flex-1 min-w-0">{wasteType.name}</span>
                    <span className="text-xs text-gray-500 hidden sm:inline flex-shrink-0">({wasteType.unit})</span>
                  </Label>
                  <div className="relative">
                    <Input
                      id={wasteType.id}
                      type="number"
                      min="0"
                      step="0.1"
                      placeholder="0.0"
                      {...register(`weights.${wasteType.id}`, {
                        valueAsNumber: true,
                        setValueAs: (value) => (value === "" ? 0 : Number(value)),
                      })}
                      className="pr-12 border-green-200 focus:border-green-400 text-base h-12"
                      inputMode="decimal"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 pointer-events-none">
                      kg
                    </span>
                  </div>
                  {errors.weights?.[wasteType.id] && (
                    <p className="text-xs text-red-600">{errors.weights[wasteType.id]?.message}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons - Enhanced mobile layout */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="submit"
              disabled={!hasAnyWeight || isCalculating}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white disabled:opacity-50 h-12 text-base font-medium touch-manipulation"
            >
              {isCalculating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  <span className="hidden sm:inline">Calculating...</span>
                  <span className="sm:hidden">Calculating...</span>
                </>
              ) : (
                <>
                  <Calculator className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">Calculate Impact</span>
                  <span className="sm:hidden">Calculate</span>
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={isCalculating}
              className="sm:w-auto border-green-300 text-green-700 hover:bg-green-50 bg-transparent h-12 touch-manipulation"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              <span>Reset</span>
            </Button>
          </div>

          {!hasAnyWeight && (
            <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-xs sm:text-sm text-green-700 dark:text-green-300 leading-relaxed">
                Enter at least one waste amount to calculate your environmental impact
              </p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
