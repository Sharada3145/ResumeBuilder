'use client'

import { useState, useEffect } from 'react'
import jsPDF from 'jspdf'

export default function Preview() {
  const [resume, setResume] = useState('')

  useEffect(() => {
    const fetchResume = async () => {
      const response = await fetch('/api/preview')
      if (response.ok) {
        const data = await response.json()
        setResume(data.resume || 'No resume generated yet.')
      }
    }
    fetchResume()
  }, [])

  const handleExportPDF = () => {
    const doc = new jsPDF()
    doc.text(resume, 10, 10)
    doc.save('resume.pdf')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📋</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Preview & Export Resume</h1>
            <p className="text-gray-600 mt-2">Review your AI-generated resume and export it</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-8 border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Resume</h2>
            <div className="bg-white p-6 rounded-lg border shadow-sm">
              <pre className="whitespace-pre-wrap text-gray-800 font-mono text-sm leading-relaxed">{resume}</pre>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleExportPDF}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
            >
              <span className="mr-2">📄</span>
              Export to PDF
            </button>
            <button
              onClick={() => window.print()}
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
            >
              <span className="mr-2">🖨️</span>
              Print Resume
            </button>
          </div>

          <div className="mt-8 text-center">
            <a href="/" className="text-red-600 hover:text-red-800 font-medium transition-colors">
              ← Back to Home
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}