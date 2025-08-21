"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimatedCounter } from "@/components/animated-counter"
import { ImpactChart } from "@/components/impact-chart"
import { ImpactHistory } from "@/components/impact-history"
import { usePDFExport } from "@/hooks/use-pdf-export"
import { Leaf, TreePine, Car, Smartphone, Lightbulb, BarChart3, Download } from "lucide-react"
import type { CalculationResult } from "@/lib/types"
import { getImpactEquivalents, formatCO2Amount } from "@/lib/calculations"
import { motion } from "framer-motion"

interface ResultsDisplayProps {
  result?: CalculationResult | null
  isCalculating?: boolean
  location?: string
}

export function ResultsDisplay({ result, isCalculating, location }: ResultsDisplayProps) {
  const { exportToPDF, isExporting, error } = usePDFExport()

  if (isCalculating) {
    return (
      <div className="space-y-6">
        <Card className="bg-white/80 backdrop-blur-sm border-green-200 dark:bg-gray-900/80 dark:border-green-800">
          <CardHeader>
            <CardTitle className="text-green-800 dark:text-green-200 flex items-center space-x-2">
              <Leaf className="h-5 w-5" />
              <span>Environmental Impact</span>
            </CardTitle>
            <CardDescription>Calculating your CO₂ savings...</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="h-16 w-16 mx-auto mb-4 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-gray-600 dark:text-gray-400">Processing your environmental impact...</p>
            </div>
          </CardContent>
        </Card>
        <ImpactHistory />
      </div>
    )
  }

  if (!result) {
    return (
      <div className="space-y-6">
        <Card className="bg-white/80 backdrop-blur-sm border-green-200 dark:bg-gray-900/80 dark:border-green-800">
          <CardHeader>
            <CardTitle className="text-green-800 dark:text-green-200 flex items-center space-x-2">
              <Leaf className="h-5 w-5" />
              <span>Environmental Impact</span>
            </CardTitle>
            <CardDescription>Your CO₂ savings will appear here after calculation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <Leaf className="h-16 w-16 mx-auto mb-4 text-green-300" />
              <p className="text-sm sm:text-base">
                Enter waste amounts and click "Calculate Impact" to see your environmental contribution
              </p>
            </div>
          </CardContent>
        </Card>
        <ImpactHistory />
      </div>
    )
  }

  const equivalents = getImpactEquivalents(result.total)
  const maxBreakdownValue = Math.max(...result.breakdown.map((item) => item.co2Saved))

  const handlePDFExport = () => {
    exportToPDF(result)
  }

  return (
    <div className="space-y-6">
      {/* Main Results Card */}
      <Card className="bg-white/80 backdrop-blur-sm border-green-200 dark:bg-gray-900/80 dark:border-green-800">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle className="text-green-800 dark:text-green-200 flex items-center space-x-2">
                <Leaf className="h-5 w-5" />
                <span>Environmental Impact</span>
              </CardTitle>
              <CardDescription>Thank you for making a positive impact in your community!</CardDescription>
            </div>
            <Button
              onClick={handlePDFExport}
              disabled={isExporting}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2 border-green-200 text-green-700 hover:bg-green-50 dark:border-green-800 dark:text-green-300 dark:hover:bg-green-950 bg-transparent"
            >
              <Download className="h-4 w-4" />
              <span>{isExporting ? "Generating..." : "Export PDF"}</span>
            </Button>
          </div>
          {error && (
            <div className="mt-2 p-2 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded text-red-700 dark:text-red-300 text-sm">
              PDF Export Error: {error}
            </div>
          )}
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-auto p-1">
              <TabsTrigger value="overview" className="text-xs sm:text-sm py-2">
                Overview
              </TabsTrigger>
              <TabsTrigger value="charts" className="text-xs sm:text-sm py-2 flex items-center justify-center gap-1">
                <BarChart3 className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Charts</span>
                <span className="sm:hidden">Data</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              {/* Total CO₂ Saved - Enhanced mobile display */}
              <motion.div className="text-center p-4 sm:p-6 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800 transform transition-all duration-500 hover:scale-105 animate-fade-in">
                <motion.div className="text-3xl sm:text-4xl font-bold text-green-800 dark:text-green-200 mb-2 animate-bounce-in">
                  <AnimatedCounter value={result.total} decimals={2} suffix=" kg" duration={2000} />
                </motion.div>
                <motion.p className="text-sm sm:text-base text-green-600 dark:text-green-400 font-medium animate-slide-up">
                  CO₂ Emissions Saved
                </motion.p>
              </motion.div>

              {/* Breakdown by Waste Type - Mobile optimized */}
              <motion.div className="space-y-3">
                <motion.h3 className="font-semibold text-green-800 dark:text-green-200 text-sm sm:text-base animate-slide-up">
                  Breakdown by Material
                </motion.h3>
                {result.breakdown.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="space-y-2 animate-slide-in-left"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <motion.div className="flex items-center justify-between">
                      <motion.div className="flex items-center space-x-2 min-w-0 flex-1">
                        <motion.div
                          className="w-3 h-3 rounded-full flex-shrink-0 animate-pulse"
                          style={{ backgroundColor: item.color }}
                        />
                        <motion.span className="text-xs sm:text-sm font-medium truncate animate-fade-in">
                          {item.name}
                        </motion.span>
                        <Badge variant="secondary" className="text-xs flex-shrink-0 animate-fade-in">
                          {item.weight}kg
                        </Badge>
                      </motion.div>
                      <motion.span className="text-xs sm:text-sm font-semibold text-green-700 dark:text-green-300 ml-2 animate-fade-in">
                        {formatCO2Amount(item.co2Saved)}
                      </motion.span>
                    </motion.div>
                    <Progress value={(item.co2Saved / maxBreakdownValue) * 100} className="h-2 animate-progress-fill" />
                  </motion.div>
                ))}
              </motion.div>

              {/* Impact Equivalents - Enhanced mobile grid */}
              <motion.div className="space-y-3">
                <motion.h3 className="font-semibold text-green-800 dark:text-green-200 text-sm sm:text-base animate-slide-up">
                  Impact Equivalents
                </motion.h3>
                <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { icon: TreePine, value: equivalents.treesPlanted, label: "Trees planted", color: "blue" },
                    { icon: Car, value: `${equivalents.kmDriven}km`, label: "Car travel avoided", color: "orange" },
                    { icon: Smartphone, value: equivalents.phoneCharges, label: "Phone charges", color: "purple" },
                    {
                      icon: Lightbulb,
                      value: `${equivalents.lightBulbHours}h`,
                      label: "LED bulb hours",
                      color: "yellow",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      className={`flex items-center space-x-3 p-3 bg-${item.color}-50 dark:bg-${item.color}-950 rounded-lg transform transition-all duration-300 hover:scale-105 animate-slide-in-right`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <item.icon className={`h-5 w-5 text-${item.color}-600 flex-shrink-0`} />
                      <div className="min-w-0">
                        <div
                          className={`font-semibold text-${item.color}-800 dark:text-${item.color}-200 text-sm sm:text-base`}
                        >
                          {item.value}
                        </div>
                        <div className={`text-xs text-${item.color}-600 dark:text-${item.color}-400`}>{item.label}</div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Methodology Note - Mobile optimized */}
              <motion.div className="text-xs text-gray-500 dark:text-gray-400 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg animate-slide-up">
                <motion.p className="font-medium mb-1 animate-slide-up">Methodology:</motion.p>
                <motion.p className="leading-relaxed animate-slide-up">
                  Calculations are estimates based on configurable emission factors. Emission factors are illustrative -
                  replace with your data source for accuracy.
                </motion.p>
              </motion.div>
            </TabsContent>

            <TabsContent value="charts" className="mt-6">
              <ImpactChart result={result} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Impact History */}
      <ImpactHistory currentResult={result} />
    </div>
  )
}
