export interface CV {
  basics: Basics
  work: Array<Work>
  education: Array<Education>
  skills?: Array<SkillGroup>
  languages?: Array<Language>
  certificates?: Array<Certificate>
  publications: Array<Publication>
  interests: Array<Interest>
  projects: Array<Project>
}

/** "YYYY-MM" or "YYYY" */
export type DateStr = string

export interface Basics {
  name: string
  label: string
  image: string
  email: string
  phone: string
  url: string
  summary: string
  /** Shown as the banner in the hero. */
  availability?: string
  hobbies?: Array<string>
  location: Location
  profiles: Array<Profile>
}

export interface Location {
  address: string
  postalCode: string
  city: string
  countryCode: string
  region: string
}

export interface Profile {
  network: string
  username: string
  url: string
}

export interface Work {
  name: string
  position: string
  url: string
  startDate: DateStr
  endDate: DateStr | null
  summary?: string
  highlights?: Array<string>
  location?: string
  workType?: string
}

export interface Education {
  institution: string
  url?: string
  area: string
  studyType: string
  startDate: DateStr
  endDate: DateStr | null
  score?: string
  courses?: Array<string>
}

export interface SkillGroup {
  category: string
  keywords: Array<string>
}

export interface Language {
  language: string
  fluency: string
  /** Optional proof of level, e.g. "TOEFL iBT 99/120". */
  certificate?: string
}

export interface Certificate {
  name: string
  issuer: string
  date: DateStr
  url?: string
  /** Optional detail, e.g. a score. */
  summary?: string
}

export interface Publication {
  name: string
  publisher?: string
  releaseDate: DateStr
  url: string
  doi?: string
  /** Link to the code repository behind the paper. */
  code?: string
  summary?: string
  authors?: Array<string>
}

export interface Project {
  name: string
  isActive: boolean
  isNew?: boolean
  description: string
  highlights: Array<string>
  url?: string
  github?: string
  /** Link to the related paper. */
  paper?: string
}

export interface Interest {
  name: string
  keywords: Array<string>
}
