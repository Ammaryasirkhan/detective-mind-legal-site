import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LEGAL_META } from '../content/legalText.js'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const active = (p) => (pathname === p ? { textDecoration: 'underline' } : undefined)

  return (
    <div className="container">
      <div className="nav">
        <div className="brand">
          <span style={{fontSize: 18}}>🕵️</span>
          <span>{LEGAL_META.appName}</span>
          <span className="badge">Legal</span>
        </div>
        <div className="links">
          <Link to="/" style={active('/')}>Home</Link>
          <Link to="/privacy" style={active('/privacy')}>Privacy</Link>
          <Link to="/terms" style={active('/terms')}>Terms</Link>
          <Link to="/consent" style={active('/consent')}>Consent</Link>
        </div>
      </div>

      {children}

      <div className="footer">
        <div>
          <span className="kbd">Last updated</span> <span>{LEGAL_META.lastUpdated}</span>
        </div>
        <div className="muted">
          Contact: <a href={`mailto:${LEGAL_META.supportEmail}`}>{LEGAL_META.supportEmail}</a>
        </div>
      </div>
    </div>
  )
}
