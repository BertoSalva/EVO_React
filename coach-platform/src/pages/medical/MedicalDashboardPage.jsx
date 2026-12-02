import React, { useCallback, useEffect, useState } from 'react'
import { BadgeCheck, FileText, Pencil, Trash2, Upload } from 'lucide-react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { PageShell } from '@/components/layout/PageShell'
import { useAuth } from '@/context/AuthContext'
import { MEDICAL_DISCIPLINES, disciplineLabel, medicalLogoUrl, medicalService } from '@/services/medicalService'
import { LogoPanel } from '@/components/common/LogoPanel'
import { MAX_DOCUMENT_BYTES } from '@/constants'

const TABS = [
  { id: 'practitioners', label: 'Linked practitioners' },
  { id: 'details', label: 'Team details' },
]

const EMPTY_PRACTITIONER = {
  fullName: '',
  discipline: 'Physiotherapist',
  registrationNumber: '',
  email: '',
  phone: '',
  institution: '',
  notes: '',
}

const orNull = (value) => value.trim() || null

function DetailsTab() {
  const [form, setForm] = useState(null)
  const [logo, setLogo] = useState({ id: null, logoKey: null })
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    medicalService.getProfile()
      .then((p) => {
        setLogo({ id: p.id, logoKey: p.logoKey })
        setForm({
          displayName: p.displayName || '',
          institutionRepresented: p.institutionRepresented || '',
          practiceNumber: p.practiceNumber || '',
          phone: p.phone || '',
          city: p.city || '',
        })
      })
      .catch((err) => setError(err.message))
  }, [])

  const set = (key) => (event) => {
    setSaved(false)
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const save = async (event) => {
    event.preventDefault()
    setError('')
    setSaved(false)
    if (!form.displayName.trim()) return setError('Please enter a name.')
    setBusy(true)
    try {
      await medicalService.updateProfile({
        displayName: form.displayName.trim(),
        institutionRepresented: orNull(form.institutionRepresented),
        practiceNumber: orNull(form.practiceNumber),
        phone: orNull(form.phone),
        city: orNull(form.city),
      })
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  if (!form) return error ? <Notice>{error}</Notice> : <p className="empty-note">Loading…</p>

  return (
    <>
    <LogoPanel
      src={medicalLogoUrl(logo.id, logo.logoKey)}
      hasLogo={Boolean(logo.logoKey)}
      onUpload={medicalService.uploadLogo}
      onRemove={medicalService.deleteLogo}
      onChange={(p) => setLogo({ id: p.id, logoKey: p.logoKey })}
    />
    <form className="waitlist-form" onSubmit={save} noValidate>
      <Field label="Name">        <input value={form.displayName} onChange={set('displayName')} />
      </Field>
      <Field label="Institution you represent">
        <input value={form.institutionRepresented} onChange={set('institutionRepresented')} placeholder="School, club, union or practice" />
      </Field>
      <div className="form-row">
        <Field label="Practice number (optional)">
          <input value={form.practiceNumber} onChange={set('practiceNumber')} />
        </Field>
        <Field label="Phone">
          <input type="tel" value={form.phone} onChange={set('phone')} />
        </Field>
      </div>
      <Field label="City">
        <input value={form.city} onChange={set('city')} />
      </Field>
      <Notice>{error}</Notice>
      {saved ? <Notice kind="ok"><BadgeCheck size={14} /> Details saved.</Notice> : null}
      <button className="primary-button" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save details'}</button>
    </form>
    </>
  )
}

function PractitionerForm({ initial, onSaved, onCancel }) {
  const [form, setForm] = useState(initial.id ? { ...EMPTY_PRACTITIONER, ...nullsToEmpty(initial) } : EMPTY_PRACTITIONER)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!form.fullName.trim()) return setError('Please enter the practitioner\'s name.')
    if (file && file.size > MAX_DOCUMENT_BYTES) return setError('That file is larger than 10 MB.')
    setBusy(true)
    try {
      const body = {
        fullName: form.fullName.trim(),
        discipline: form.discipline,
        registrationNumber: orNull(form.registrationNumber),
        email: orNull(form.email),
        phone: orNull(form.phone),
        institution: orNull(form.institution),
        notes: orNull(form.notes),
      }
      const saved = initial.id
        ? await medicalService.updatePractitioner(initial.id, body)
        : await medicalService.addPractitioner(body)
      if (file) await medicalService.uploadQualification(saved.id, file)
      onSaved()
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form className="waitlist-form upload-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <Field label="Full name">
          <input value={form.fullName} onChange={set('fullName')} />
        </Field>
        <Field label="Discipline">
          <select value={form.discipline} onChange={set('discipline')}>
            {MEDICAL_DISCIPLINES.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </Field>
      </div>
      <div className="form-row">
        <Field label="Registration / practice number (optional)">
          <input value={form.registrationNumber} onChange={set('registrationNumber')} />
        </Field>
        <Field label="Institution (optional)">
          <input value={form.institution} onChange={set('institution')} />
        </Field>
      </div>
      <div className="form-row">
        <Field label="Email (optional)">
          <input type="email" value={form.email} onChange={set('email')} />
        </Field>
        <Field label="Phone (optional)">
          <input type="tel" value={form.phone} onChange={set('phone')} />
        </Field>
      </div>
      <Field label="Other relevant information (optional)">
        <textarea rows={3} value={form.notes} onChange={set('notes')} />
      </Field>
      <Field
        label="Proof of qualification"
        hint={initial.hasQualification ? 'A file is already uploaded. Choose another to replace it.' : 'PDF, JPG or PNG, up to 10 MB.'}
      >
        <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFile(e.target.files?.[0] || null)} />
      </Field>
      <Notice>{error}</Notice>
      <div className="form-row">
        <button className="primary-button" type="submit" disabled={busy}>
          {busy ? 'Saving…' : initial.id ? 'Save changes' : 'Link practitioner'}
        </button>
        <button className="secondary-button" type="button" onClick={onCancel} disabled={busy}>Cancel</button>
      </div>
    </form>
  )
}

function nullsToEmpty(item) {
  return Object.fromEntries(Object.entries(item).map(([k, v]) => [k, v ?? '']))
}

function PractitionersTab() {
  const [items, setItems] = useState(null)
  const [editing, setEditing] = useState(null) // null | {} (new) | practitioner
  const [error, setError] = useState('')

  const load = useCallback(() => {
    medicalService.listPractitioners().then(setItems).catch((err) => setError(err.message))
  }, [])

  useEffect(load, [load])

  const remove = async (item) => {
    if (!window.confirm(`Remove ${item.fullName}?`)) return
    setError('')
    try {
      await medicalService.deletePractitioner(item.id)
      load()
    } catch (err) {
      setError(err.message)
    }
  }

  const openFile = async (item) => {
    setError('')
    try {
      await medicalService.openQualification(item.id)
    } catch (err) {
      setError(err.message)
    }
  }

  if (editing) {
    return (
      <PractitionerForm
        initial={editing}
        onCancel={() => setEditing(null)}
        onSaved={() => {
          setEditing(null)
          load()
        }}
      />
    )
  }

  return (
    <>
      <Notice>{error}</Notice>
      {items === null ? (
        <p className="empty-note">Loading…</p>
      ) : items.length ? (
        <ul className="item-list">
          {items.map((item) => (
            <li key={item.id}>
              <div className="item-main">
                <strong>{item.fullName} · {disciplineLabel(item.discipline)}</strong>
                <span>
                  {[item.registrationNumber && `Reg. ${item.registrationNumber}`, item.institution, item.email, item.phone]
                    .filter(Boolean)
                    .join(' · ') || 'No further details'}
                </span>
                {item.notes ? <span className="item-note">{item.notes}</span> : null}
                <span>{item.hasQualification ? `Proof of qualification: ${item.qualificationFileName}` : 'No proof of qualification uploaded'}</span>
              </div>
              {item.hasQualification ? (
                <button type="button" className="icon-button small" onClick={() => openFile(item)} aria-label={`View qualification for ${item.fullName}`}>
                  <FileText size={15} />
                </button>
              ) : null}
              <button type="button" className="icon-button small" onClick={() => setEditing(item)} aria-label={`Edit ${item.fullName}`}>
                <Pencil size={15} />
              </button>
              <button type="button" className="icon-button small" onClick={() => remove(item)} aria-label={`Remove ${item.fullName}`}>
                <Trash2 size={15} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No practitioners linked yet.</p>
      )}
      <button type="button" className="primary-button" onClick={() => setEditing({})}>
        <Upload size={16} /> Link a practitioner
      </button>
    </>
  )
}

export function MedicalDashboardPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState('practitioners')

  return (
    <PageShell>
      <section className="dash-section">
        <div className="container dash-container">
          <div className="dash-heading">
            <p className="section-kicker">Healthcare</p>
            <h1>Welcome{user?.fullName ? `, ${user.fullName.split(' ')[0]}` : ''}.</h1>
          </div>
          <div className="type-tabs wide" role="tablist" aria-label="Healthcare sections">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={tab === item.id ? 'active' : ''}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <section className="panel">
            {tab === 'practitioners' ? <PractitionersTab /> : <DetailsTab />}
          </section>
        </div>
      </section>
    </PageShell>
  )
}
