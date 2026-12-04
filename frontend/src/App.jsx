import { useState } from 'react'
import { ShieldCheck, ScanSearch, ImagePlus, FileText, Activity, AlertCircle, CheckCircle2 } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function App() {
  const [headline, setHeadline] = useState('')
  const [article, setArticle] = useState('')
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [apiStatus, setApiStatus] = useState('Checking')

  async function checkApi() {
    try {
      const response = await fetch(`${API_URL}/api/health`)
      if (!response.ok) throw new Error('API unavailable')
      setApiStatus('Connected')
    } catch {
      setApiStatus('Offline')
    }
  }

  useState(() => { checkApi() }, [])

  function onImageChange(event) {
    const file = event.target.files?.[0]
    setImage(file || null)
    setPreview(file ? URL.createObjectURL(file) : '')
    setResult(null)
    setError('')
  }

  async function submit(event) {
    event.preventDefault()
    setError('')
    setResult(null)
    if (!headline.trim() || !article.trim() || !image) {
      setError('Add a headline, article text, and an image before submitting.')
      return
    }
    const data = new FormData()
    data.append('headline', headline)
    data.append('article', article)
    data.append('image', image)
    setBusy(true)
    try {
      const response = await fetch(`${API_URL}/api/analyze`, { method: 'POST', body: data })
      const payload = await response.json()
      if (!response.ok) throw new Error(payload.detail || 'Analysis request failed.')
      setResult(payload)
    } catch (err) {
      setError(`${err.message} Check that the FastAPI server is running.`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><ShieldCheck size={22}/></span><span>veritas<span className="brand-ai">.ai</span></span></div>
        <div className="side-label">WORKSPACE</div>
        <div className="nav-item active"><ScanSearch size={18}/> News analysis</div>
        <div className="side-note">MULTIMODAL CREDIBILITY</div>
        <div className="sidebar-bottom">
          <div className="status-dot"/>
          <div><strong>API {apiStatus}</strong><small>{API_URL}</small></div>
        </div>
      </aside>

      <section className="main">
        <header className="topbar"><span>Workspace / <strong>News analysis</strong></span><span className="beta">RESEARCH PREVIEW</span></header>
        <div className="content">
          <div className="eyebrow"><Activity size={14}/> MULTIMODAL VERIFICATION</div>
          <h1>Understand the story.<br/><span>Examine the evidence.</span></h1>
          <p className="intro">Submit a news headline, article, and its accompanying image. Veritas AI will assess text credibility signals and image-context consistency.</p>

          <form className="analysis-card" onSubmit={submit}>
            <div className="section-heading"><div className="step">01</div><div><h2>News content</h2><p>Provide the claim and supporting article text.</p></div></div>
            <label>NEWS HEADLINE</label>
            <input value={headline} onChange={e => setHeadline(e.target.value)} placeholder="Enter the news headline..." maxLength={300}/>
            <label>ARTICLE CONTENT</label>
            <textarea value={article} onChange={e => setArticle(e.target.value)} placeholder="Paste the article text here..." rows={6} maxLength={20000}/>
            <div className="section-heading image-heading"><div className="step">02</div><div><h2>Visual evidence</h2><p>Upload the image associated with this news story.</p></div></div>
            <label className="upload-zone">
              {preview ? <img src={preview} alt="Selected upload preview" className="preview"/> : <span className="upload-icon"><ImagePlus size={23}/></span>}
              <strong>{image ? image.name : 'Choose an image to analyse'}</strong>
              <small>JPG, PNG or WEBP · Maximum 8 MB</small>
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onImageChange}/>
            </label>
            {error && <div className="message error"><AlertCircle size={17}/>{error}</div>}
            {result && <div className="message success"><CheckCircle2 size={17}/><div><strong>Input received successfully.</strong><br/>{result.message}</div></div>}
            <button className="submit" disabled={busy}>{busy ? 'Submitting...' : <><ScanSearch size={18}/> Submit for analysis</>}</button>
            <p className="disclaimer"><ShieldCheck size={14}/> No credibility score is generated until the ML models are integrated.</p>
          </form>
          <footer>VERITAS AI <span>·</span> MULTIMODAL FAKE NEWS & CREDIBILITY ANALYSIS</footer>
        </div>
      </section>
    </main>
  )
}
