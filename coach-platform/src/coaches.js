// Coach listings shown in the "Find a coach" directory.
//
// PLACEHOLDER DATA: every entry below is a sample so the layout can be reviewed.
// Replace these with real coaches (with their consent) before the site goes live.
//
// Fields:
//   id             unique string
//   name           coach's full name
//   sport          must match one of the sports used in the filter
//   city           city the coach works in
//   bio            one or two sentences
//   qualifications array of short strings
//   experience     short string, e.g. "10 years"
//   photo          optional image URL or imported asset; initials are shown when omitted
//   email          optional; when set, "Enquire" opens an email instead of the waitlist form

export const coaches = [
  {
    id: 'sample-1',
    name: 'Sample Coach One',
    sport: 'Rugby',
    city: 'Johannesburg',
    bio: 'Sample listing. Replace with a real coach profile.',
    qualifications: ['Level 3 Coaching Certificate', 'First Aid'],
    experience: '10 years',
  },
  {
    id: 'sample-2',
    name: 'Sample Coach Two',
    sport: 'Football',
    city: 'Cape Town',
    bio: 'Sample listing. Replace with a real coach profile.',
    qualifications: ['UEFA B Licence'],
    experience: '7 years',
  },
  {
    id: 'sample-3',
    name: 'Sample Coach Three',
    sport: 'Netball',
    city: 'Durban',
    bio: 'Sample listing. Replace with a real coach profile.',
    qualifications: ['Level 2 Netball Coach', 'Youth Development'],
    experience: '5 years',
  },
  {
    id: 'sample-4',
    name: 'Sample Coach Four',
    sport: 'Cricket',
    city: 'Pretoria',
    bio: 'Sample listing. Replace with a real coach profile.',
    qualifications: ['Level 2 Cricket Coach'],
    experience: '8 years',
  },
  {
    id: 'sample-5',
    name: 'Sample Coach Five',
    sport: 'Athletics',
    city: 'Johannesburg',
    bio: 'Sample listing. Replace with a real coach profile.',
    qualifications: ['Athletics Level 3', 'Strength and Conditioning'],
    experience: '12 years',
  },
]

export const sportOptions = ['Rugby', 'Football', 'Netball', 'Cricket', 'Athletics', 'Multi-sport']
