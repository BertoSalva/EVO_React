import React, { useEffect, useState } from 'react'
import { Field } from '@/components/common/Field'
import { Notice } from '@/components/common/Notice'
import { BANK_ACCOUNT_TYPES } from '@/constants'
import { coachService } from '@/services/coachService'

export function BankPanel() {
  const empty = { accountHolder: '', bankName: '', accountNumber: '', branchCode: '', accountType: 'Cheque' }
  const [form, setForm] = useState(empty)
  const [masked, setMasked] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    coachService.getBank()
      .then((bank) => {
        if (!active || !bank) return
        setMasked(bank.accountNumberMasked || '')
        setForm({ ...empty, accountHolder: bank.accountHolder, bankName: bank.bankName, branchCode: bank.branchCode, accountType: bank.accountType || 'Cheque' })
      })
      .catch(() => {})
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const set = (key) => (event) => {
    setSaved(false)
    setForm((current) => ({ ...current, [key]: event.target.value }))
  }

  const save = async (event) => {
    event.preventDefault()
    setError('')
    setSaved(false)
    if (!form.accountHolder.trim() || !form.bankName.trim() || !form.accountNumber.trim() || !form.branchCode.trim()) {
      return setError('Please complete all bank fields. Re-enter your account number to update it.')
    }
    setBusy(true)
    try {
      const bank = await coachService.saveBank({ ...form })
      setMasked(bank.accountNumberMasked || '')
      setForm((current) => ({ ...current, accountNumber: '' }))
      setSaved(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="waitlist-form" onSubmit={save} noValidate>
      {masked ? <p className="empty-note">Account on file: {masked}</p> : null}
      <div className="form-row">
        <Field label="Account holder">
          <input value={form.accountHolder} onChange={set('accountHolder')} autoComplete="off" />
        </Field>
        <Field label="Bank">
          <input value={form.bankName} onChange={set('bankName')} autoComplete="off" />
        </Field>
      </div>
      <div className="form-row">
        <Field label="Account number">
          <input inputMode="numeric" value={form.accountNumber} onChange={set('accountNumber')} autoComplete="off" />
        </Field>
        <Field label="Branch code">
          <input inputMode="numeric" value={form.branchCode} onChange={set('branchCode')} autoComplete="off" />
        </Field>
      </div>
      <Field label="Account type">
        <select value={form.accountType} onChange={set('accountType')}>
          {BANK_ACCOUNT_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </Field>
      <Notice>{error}</Notice>
      {saved ? <Notice kind="ok">Bank details saved.</Notice> : null}
      <button className="secondary-button" type="submit" disabled={busy}>
        {busy ? 'Saving…' : 'Save bank details'}
      </button>
    </form>
  )
}
