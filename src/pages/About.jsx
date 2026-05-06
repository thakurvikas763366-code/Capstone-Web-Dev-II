import Navbar from '../layout/Navbar'
import Footer from '../layout/Footer'
import DarkModeToggle from '../ui/DarkModeToggle'

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar>
        <DarkModeToggle />
      </Navbar>

      <header className="py-12 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            About CodePlayground
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A modern coding environment built with React, Vite & Tailwind CSS
          </p>
        </div>
      </header>

      <main className="py-12 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              ⚛️ Features
            </h2>
            <ul className="space-y-3">
              {['Fast Development', 'Beautiful UI', 'Responsive Design', 'Dark Mode Support', 'Real-time Preview'].map((f, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span>✅</span>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{f}</h3>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              🔧 Tech Stack
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['React', 'Vite', 'Tailwind CSS', 'React Router', 'Axios', 'PostCSS'].map((t, i) => (
                <div key={i} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{t}</h4>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Documentation', 'Support', 'Contact'].map((link, index) => (
            <a key={index} href="#" className="px-6 py-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 transition-all text-center">
              {link}
            </a>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default About