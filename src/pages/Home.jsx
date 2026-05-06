import { Link } from 'react-router-dom'
import Navbar from '../layout/Navbar'
import Footer from '../layout/Footer'
import DarkModeToggle from '../ui/DarkModeToggle'
import { useTheme } from '../contexts/ThemeContext'

const Home = () => {
  useTheme()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">

      {/* Navbar */}
      <Navbar>
        <DarkModeToggle />
      </Navbar>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center">

          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            CodePlayground
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8">
            Interactive coding environment with live preview
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-2xl mx-auto">

            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Fast Development
              </h3>
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Live Preview
              </h3>
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Multi-file Support
              </h3>
            </div>

          </div>

          {/* Start Button (FIXED) */}
          <div className="mt-16">
            <Link
              to="/playground"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
            >
              Start Coding
            </Link>
          </div>

        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Home