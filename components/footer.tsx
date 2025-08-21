import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col space-y-6 md:space-y-0 md:flex-row md:items-center md:justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center justify-center md:justify-start space-x-2">
          <img src="logo.png" alt="Not Found" className="h-6 w-6 md:h-8 md:w-8 text-green-600"/>
            <span className="text-lg font-semibold text-green-800 dark:text-green-200">3R Zero Waste Pvt Ltd</span>
          </div>

          {/* Description */}
          <div className="text-sm text-green-600 dark:text-green-400 text-center md:text-left max-w-md">
            <p>Making a positive impact in your community through environmental awareness and action.</p>
            <p className="mt-1">© 2025 3R Zero Waste Pvt Ltd. All rights reserved.</p>
          </div>

          {/* Links */}
          <div className="flex justify-center md:justify-end space-x-6 text-sm">
            <a
              href="/about"
              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 transition-colors"
            >
              About
            </a>
            <a
              href="/privacy"
              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 transition-colors"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 transition-colors"
            >
              Terms
            </a>
          </div>
        </div>

        {/* Environmental Message */}
        <div className="mt-6 pt-6 border-t border-green-200 dark:border-green-800 text-center">
          <p className="text-xs text-green-500 dark:text-green-500">
            🌱 This calculator helps track environmental impact - every small action contributes to a sustainable future
          </p>
        </div>
      </div>
    </footer>
  )
}
