export const PRIVACY_NOTICE = {
  title: 'EVO Sports Group - Privacy Notice (POPIA)',
  updated: 'December 2026',
  sections: [
    {
      heading: 'Who we are',
      body: [
        'EVO Sports Group ("EVO", "we", "us") is the responsible party for the personal information you give us on this platform. We comply with the Protection of Personal Information Act 4 of 2013 (POPIA).',
        'Contact: info@evosportsgroup.co.za',
      ],
    },
    {
      heading: 'What information we collect',
      body: [
        'Account details: your name, email address, phone number, city and password (stored securely, never in plain text).',
        'For coaches: profile details, photo, qualifications and identity documents, references, and banking details used for payouts.',
        'For healthcare practitioners and institutions: practice or institution details and practice number.',
        'How you found us, and technical information needed to keep the platform secure.',
      ],
    },
    {
      heading: 'Why we collect it',
      body: [
        'To create and run your account and to contact you about it.',
        'To screen and verify coaches, including checking documents and contacting the referees you list.',
        'To connect coaches, schools, clubs, parents, athletes and healthcare practitioners.',
        'To process payouts, keep the platform safe, prevent fraud and meet our legal obligations.',
        'To understand how people find EVO so we can improve our outreach.',
      ],
    },
    {
      heading: 'Who we share it with',
      body: [
        'Your public coach profile (name, photo, headline, sports, city) is visible to visitors once you are verified.',
        'Documents, identity details and banking details are not made public. They are only seen by authorised EVO staff.',
        'We use trusted service providers, such as hosting and email delivery, who may only use your information to provide their service to us.',
        'We do not sell your personal information. We disclose it only where the law requires.',
      ],
    },
    {
      heading: 'How we protect it',
      body: [
        'We use reasonable technical and organisational safeguards, including encrypted connections, access controls and secure password storage.',
        'If your information is compromised we will notify you and the Information Regulator as POPIA requires.',
      ],
    },
    {
      heading: 'How long we keep it',
      body: [
        'We keep your information only for as long as your account is active or as needed for the purposes above, or as the law requires. You can ask us to delete it, subject to legal record-keeping duties.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'You may ask to access, correct or delete your personal information, object to its processing, or withdraw your consent at any time by emailing info@evosportsgroup.co.za. Withdrawing consent does not affect processing that already took place.',
        'You may lodge a complaint with the Information Regulator (South Africa): complaints.IR@justice.gov.za.',
      ],
    },
    {
      heading: 'Your consent',
      body: [
        'By ticking the consent box when you register, you confirm that you have read and understood this notice and consent to EVO processing your personal information as described, and to being contacted about your account and, for coaches, about screening and references.',
      ],
    },
  ],
}

export function privacyNoticeText() {
  const lines = [PRIVACY_NOTICE.title, `Last updated: ${PRIVACY_NOTICE.updated}`, '']
  PRIVACY_NOTICE.sections.forEach((section, index) => {
    lines.push(`${index + 1}. ${section.heading}`)
    section.body.forEach((paragraph) => lines.push(paragraph))
    lines.push('')
  })
  return lines.join('\r\n')
}

export function downloadPrivacyNotice() {
  const blob = new Blob([privacyNoticeText()], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'EVO-Privacy-Notice-POPIA.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
