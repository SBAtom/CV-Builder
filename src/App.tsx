import { useState, useRef } from 'react'
import type { ResumeData } from './types/resume'
import { initialResumeData } from './types/resume'
import { ResumeForm } from './components/Form/ResumeForm'
import { ResumePreview } from './components/Preview/ResumePreview'
import { Printer, Download } from 'lucide-react'
import { useReactToPrint } from 'react-to-print'
import './App.css'

function App() {
  const [data, setData] = useState<ResumeData>(initialResumeData)
  
  const printRef = useRef<HTMLDivElement>(null)
  
  // react-to-print hook to trigger browser print for the preview component
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${data.personalInfo.name}_简历`,
  })

  // We reuse handlePrint for PDF download (prints to PDF)
  // as it is the most reliable way to maintain CSS styling.
  const handleDownloadPDF = () => {
    handlePrint()
  }

  return (
    <div className="app-container">
      {/* Top Navigation / Header */}
      <header className="app-header">
        <div className="header-brand">
          <h1>CV Builder <span>Pro</span></h1>
        </div>
        <div className="header-actions">
          <button className="btn-base btn-outline" onClick={handlePrint}>
            <Printer size={18} />
            打印
          </button>
          <button className="btn-base btn-primary" onClick={handleDownloadPDF}>
            <Download size={18} />
            导出 PDF
          </button>
        </div>
      </header>

      {/* Main Content Split */}
      <main className="app-main">
        <aside className="app-sidebar">
          <div className="sidebar-inner">
            <ResumeForm data={data} onChange={setData} />
          </div>
        </aside>
        
        <section className="app-preview">
          <div className="preview-container" ref={printRef}>
            <ResumePreview data={data} />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
