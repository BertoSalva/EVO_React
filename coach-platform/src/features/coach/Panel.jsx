import React from 'react'

export function Panel({ step, title, intro, children }) {
  return (
    <section className="panel">
      <header className="panel-head">
        {step ? <span className="panel-step">{step}</span> : null}
        <div>
          <h2>{title}</h2>
          {intro ? <p>{intro}</p> : null}
        </div>
      </header>
      {children}
    </section>
  )
}
