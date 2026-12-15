import abBiokineticistsLogo from '@/assets/ab-biokineticists-logo.png'
import fitproInstitutionLogo from '@/assets/fitpro-institution-logo-2026.png'
import kingEdwardSchoolBadge from '@/assets/king-edward-vii-preparatory-school-crest.png'
import lineoutSkillsInstitutionLogo from '@/assets/lineoutskills-institution-logo.png'
import parktownSchoolBadge from '@/assets/parktown-boys-crest-only.png'
import snugfitInstitutionLogo from '@/assets/snugfit-institution-logo.png'

export const isLineoutSkillsInstitution = (name) => /(?:lineout|lienoit)\s*skills/i.test(name)

// Bundled logos for well-known institutions; null when there is none.
export function institutionBadge(name) {
  if (/ab\s*biokineticists?/i.test(name)) return abBiokineticistsLogo
  if (/fitpro/i.test(name)) return fitproInstitutionLogo
  if (isLineoutSkillsInstitution(name)) return lineoutSkillsInstitutionLogo
  if (/snugfit/i.test(name)) return snugfitInstitutionLogo
  if (/parktown boys/i.test(name)) return parktownSchoolBadge
  if (/king edward/i.test(name)) return kingEdwardSchoolBadge
  return null
}

// Extra class names the directory uses to tune individual logos.
export function institutionCardClasses(name, hasLogo) {
  return [
    'medical-institution-card',
    'institutions-directory-card',
    hasLogo && 'has-watermark',
    /fitpro/i.test(name) && 'fitpro-institution-card',
    /snugfit/i.test(name) && 'snugfit-institution-card',
    /ab\s*biokineticists?/i.test(name) && 'ab-biokineticists-card',
    isLineoutSkillsInstitution(name) && 'lineoutskills-institution-card',
  ].filter(Boolean).join(' ')
}
