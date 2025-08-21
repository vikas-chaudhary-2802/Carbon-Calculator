"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Trash2, Calendar, TrendingUp } from "lucide-react"
import type { CalculationResult } from "@/lib/types"
import { formatCO2Amount } from "@/lib/calculations"

interface ImpactHistoryProps {
  currentResult?: CalculationResult | null
}

interface HistoryEntry extends CalculationResult {
  id: string
  location?: string
  date: string
}

export function ImpactHistory({ currentResult }: ImpactHistoryProps) {
  const [history, setHistory] = useState<HistoryEntry[]>([])

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("calculator-history")
      if (saved) {
        const parsedHistory = JSON.parse(saved) as HistoryEntry[]
        setHistory(parsedHistory.slice(-10)) // Keep only last 10 entries
      }
    } catch (error) {
      console.warn("Failed to load calculator history:", error)
    }
  }, [])

  // Save current result to history
  useEffect(() => {
    if (currentResult && currentResult.total > 0) {
      const newEntry: HistoryEntry = {
        ...currentResult,
        id: Date.now().toString(),
        date: new Date().toISOString().split("T")[0],
      }

      const updatedHistory = [...history, newEntry].slice(-10) // Keep only last 10
      setHistory(updatedHistory)

      try {
        localStorage.setItem("calculator-history", JSON.stringify(updatedHistory))
      } catch (error) {
        console.warn("Failed to save calculator history:", error)
      }
    }
  }, [currentResult])

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem("calculator-history")
  }

  const totalHistoricalImpact = history.reduce((sum, entry) => sum + entry.total, 0)
  const averageImpact = history.length > 0 ? totalHistoricalImpact / history.length : 0

  if (history.length === 0) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-green-200 dark:bg-gray-900/80 dark:border-green-800">
        <CardHeader>
          <CardTitle className="text-green-800 dark:text-green-200 flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Impact History</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <TrendingUp className="h-16 w-16 mx-auto mb-4 text-green-300" />
            <p>Your calculation history will appear here</p>
            <p className="text-sm mt-2">Complete a calculation to start tracking your environmental impact over time</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-green-200 dark:bg-gray-900/80 dark:border-green-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-green-800 dark:text-green-200 flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Impact History</span>
          </CardTitle>
          <Button
            onClick={clearHistory}
            variant="ghost"
            size="sm"
            className="text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg text-center">
            <div className="text-lg font-bold text-green-800 dark:text-green-200">
              {formatCO2Amount(totalHistoricalImpact)}
            </div>
            <div className="text-xs text-green-600 dark:text-green-400">Total Impact</div>
          </div>
          <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg text-center">
            <div className="text-lg font-bold text-blue-800 dark:text-blue-200">{formatCO2Amount(averageImpact)}</div>
            <div className="text-xs text-blue-600 dark:text-blue-400">Average per Session</div>
          </div>
        </div>

        {/* History List */}
        <ScrollArea className="h-64">
          <div className="space-y-3">
            {history
              .slice()
              .reverse()
              .map((entry, index) => (
                <div
                  key={entry.id}
                  className="p-3 border border-green-200 dark:border-green-800 rounded-lg bg-green-50/50 dark:bg-green-950/50"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium">{entry.date}</span>
                      {index === 0 && (
                        <Badge variant="secondary" className="text-xs">
                          Latest
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm font-bold text-green-700 dark:text-green-300">
                      {formatCO2Amount(entry.total)}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-2">
                    {entry.breakdown.map((item) => (
                      <Badge
                        key={item.id}
                        variant="outline"
                        className="text-xs"
                        style={{ borderColor: item.color, color: item.color }}
                      >
                        {item.name}: {item.weight}kg
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
