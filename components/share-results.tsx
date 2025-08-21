"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Share2, Copy, Twitter, Linkedin, Facebook, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { CalculationResult } from "@/lib/types"

interface ShareResultsProps {
  result: CalculationResult
}

export function ShareResults({ result }: ShareResultsProps) {
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const shareText = `I just calculated my environmental impact! 🌱 I saved ${result.total}kg of CO₂ through recycling and waste diversion. Calculate your impact too!`
  const shareUrl = typeof window !== "undefined" ? window.location.href : ""

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast({
        title: "Link copied!",
        description: "Share link has been copied to your clipboard.",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please copy the link manually.",
        variant: "destructive",
      })
    }
  }

  const handleSocialShare = (platform: string) => {
    const encodedText = encodeURIComponent(shareText)
    const encodedUrl = encodeURIComponent(shareUrl)

    let shareLink = ""

    switch (platform) {
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}&hashtags=sustainability,environment,carbonfootprint`
        break
      case "linkedin":
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&summary=${encodedText}`
        break
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`
        break
    }

    if (shareLink) {
      window.open(shareLink, "_blank", "width=600,height=400")
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Carbon Footprint Impact",
          text: shareText,
          url: shareUrl,
        })
      } catch (error) {
        // User cancelled or error occurred
      }
    }
  }

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-green-200 dark:bg-gray-900/80 dark:border-green-800">
      <CardHeader>
        <CardTitle className="text-green-800 dark:text-green-200 flex items-center space-x-2">
          <Share2 className="h-5 w-5" />
          <span>Share Your Impact</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Your Impact Summary
            </Badge>
          </div>
          <p className="text-sm text-green-700 dark:text-green-300 mb-3">{shareText}</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="font-medium">Total CO₂ Saved:</span>
              <br />
              <span className="text-green-600">{result.total}kg</span>
            </div>
            <div>
              <span className="font-medium">Materials Processed:</span>
              <br />
              <span className="text-green-600">{result.breakdown.length} types</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="share-url">Share Link</Label>
            <div className="flex space-x-2">
              <Input id="share-url" value={shareUrl} readOnly className="flex-1 text-sm" />
              <Button onClick={handleCopyLink} variant="outline" size="sm" className="shrink-0 bg-transparent">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Social Media</Label>
            <div className="flex space-x-2">
              <Button onClick={() => handleSocialShare("twitter")} variant="outline" size="sm" className="flex-1">
                <Twitter className="h-4 w-4 mr-2" />
                Twitter
              </Button>
              <Button onClick={() => handleSocialShare("linkedin")} variant="outline" size="sm" className="flex-1">
                <Linkedin className="h-4 w-4 mr-2" />
                LinkedIn
              </Button>
              <Button onClick={() => handleSocialShare("facebook")} variant="outline" size="sm" className="flex-1">
                <Facebook className="h-4 w-4 mr-2" />
                Facebook
              </Button>
            </div>
          </div>

          {typeof navigator !== "undefined" && navigator.share && (
            <Button onClick={handleNativeShare} className="w-full bg-green-600 hover:bg-green-700 text-white">
              <Share2 className="h-4 w-4 mr-2" />
              Share via Device
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
