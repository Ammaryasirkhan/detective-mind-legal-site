import React from 'react'
import { LEGAL_META } from '../content/legalText.js'

function Section({ h, p, list }) {
  return (
    <div>
      <div className="h2">{h}</div>
      {p ? p.map((t, i) => <p key={i} className="p">{t}</p>) : null}
      {list ? <ul className="list">{list.map((t, i) => <li key={i}>{t}</li>)}</ul> : null}
    </div>
  )
}

export default function Page({ doc }) {
  return (
    <div className="card">
      <div className="h1">{doc.title}</div>
      <p className="p">{doc.intro}</p>

      <hr className="hr" />

      {doc.sections.map((s, i) => <Section key={i} {...s} />)}

      <hr className="hr" />

      <p className="p muted">
        Contact: <a href={`mailto:${LEGAL_META.supportEmail}`}>{LEGAL_META.supportEmail}</a>
      </p>
    </div>
  )
}
