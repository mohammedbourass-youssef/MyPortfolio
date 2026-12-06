export type Competition = {
  id: string
  name: string
  badge: { en: string; fr: string; ar: string }
  date: { en: string; fr: string; ar: string }
  place: string
  description: { en: string; fr: string; ar: string }
  photos: { src: string; alt: { en: string; fr: string; ar: string } }[]
  certificates: { src: string; caption: { en: string; fr: string; ar: string }; alt: { en: string; fr: string; ar: string } }[]
}

export const competitions: Competition[] = [
  {
    id: 'leetcoding-2026',
    name: 'LeetCoding 2026',
    badge: { en: '3rd Place', fr: '3e place', ar: 'المركز الثالث' },
    date: { en: 'December 5, 2026', fr: '5 décembre 2026', ar: '5 ديسمبر 2026' },
    place: 'Salle informatique Code 212',
    description: {
      en: 'I won third place at LeetCoding 2026, a coding competition on HackerRank organized by Google Developer Group on Campus ENSA Fès. The prize was presented by Pr. Mustapha Ijjaali, President of Université Sidi Mohamed Ben Abdellah.',
      fr: "J’ai remporté la troisième place au LeetCoding 2026, une compétition de programmation sur HackerRank organisée par Google Developer Group on Campus ENSA Fès. Le prix m’a été remis par Pr. Mustapha Ijjaali, Président de l’Université Sidi Mohamed Ben Abdellah.",
      ar: 'حصلت على المركز الثالث في LeetCoding 2026، وهي مسابقة برمجة على HackerRank نظمها Google Developer Group on Campus ENSA Fès. وسلّمني الجائزة Pr. Mustapha Ijjaali، رئيس Université Sidi Mohamed Ben Abdellah.'
    },
    photos: [
      { src: 'competitions/leetcoding/receiving-1.jpeg', alt: { en: 'Mohammed Bourass receiving the LeetCoding 2026 prize', fr: 'Mohammed Bourass recevant le prix LeetCoding 2026', ar: 'محمد بوراس يتسلم جائزة LeetCoding 2026' } },
      { src: 'competitions/leetcoding/receiving-2.jpeg', alt: { en: 'Mohammed Bourass at LeetCoding 2026', fr: 'Mohammed Bourass au LeetCoding 2026', ar: 'محمد بوراس في LeetCoding 2026' } }
    ],
    certificates: [
      { src: 'competitions/leetcoding/third-place-certificate.jpg', caption: { en: 'Third place certificate', fr: 'Certificat de troisième place', ar: 'شهادة المركز الثالث' }, alt: { en: 'LeetCoding 2026 third place certificate', fr: 'Certificat de troisième place LeetCoding 2026', ar: 'شهادة المركز الثالث في LeetCoding 2026' } },
      { src: 'competitions/leetcoding/participation-certificate.jpg', caption: { en: 'Participation certificate', fr: 'Certificat de participation', ar: 'شهادة المشاركة' }, alt: { en: 'LeetCoding 2026 participation certificate', fr: 'Certificat de participation LeetCoding 2026', ar: 'شهادة المشاركة في LeetCoding 2026' } }
    ]
  }
]
