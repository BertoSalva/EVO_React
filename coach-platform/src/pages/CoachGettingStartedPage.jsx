import React from 'react'
import { ArrowLeft, ArrowRight, ClipboardList, ShieldCheck, Trophy, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageShell } from '@/components/layout/PageShell'
import { ROUTES, registerRoute } from '@/config/routes'

const STEPS = [
  {
    number: '01',
    title: 'Create your coach account',
    description: 'Register with your name, email and password, then read and accept EVO’s privacy notice.',
    icon: UserRound,
  },
  {
    number: '02',
    title: 'Build your profile',
    description: 'Add your coaching experience, sports and location. Upload your ID, coaching qualification, first aid certificate and police clearance, then add your referees.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Submit for screening',
    description: 'When your profile is complete, send it to EVO for review. Our team checks your documents and referee feedback before approving your listing.',
    icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'Get coaching opportunities',
    description: 'Once verified, your profile is listed for schools, clubs and families to find. Keep it up to date and be ready when coaching opportunities come along.',
    icon: Trophy,
  },
]

export function CoachGettingStartedPage() {
  return (
    <PageShell>
      <section className="coach-journey-section">
        <div className="container coach-journey-container">
          <Link className="link-button coach-journey-back" to={ROUTES.home}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to EVO
          </Link>

          <header className="coach-journey-intro">
            <p className="section-kicker">Your next step</p>
            <h1>Get started as a coach in <span>4 easy steps.</span></h1>
            <p>Set up your profile, share your credentials and get ready to be discovered by sports organisations on EVO.</p>
          </header>

          <ol className="coach-journey-steps">
            {STEPS.map(({ number, title, description, icon: Icon }) => (
              <li className="coach-journey-step" key={number}>
                <div className="coach-journey-step-top">
                  <span className="coach-journey-number">{number}</span>
                  <span className="coach-journey-icon"><Icon size={22} aria-hidden="true" /></span>
                </div>
                <h2>{title}</h2>
                <p>{description}</p>
              </li>
            ))}
          </ol>

          <div className="coach-journey-cta">
            <div>
              <strong>Ready to get started?</strong>
              <span>Create your free coach account to begin.</span>
            </div>
            <Link className="primary-button" to={registerRoute('coach')}>
              Create coach account <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
