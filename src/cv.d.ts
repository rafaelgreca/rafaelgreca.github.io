export interface CV {
  basics: Basics
  work: Array<Work>
  volunteer?: Array<Volunteer>
  education: Array<Education>
  awards?: Array<Awards>
  certificates?: Array<Certificates>
  publications: Array<Publications>
  interests: Array<Interests>
  projects: Array<Projects>
}

interface Basics {
  name: string
  label: string
  image: string
  email: string
  phone: string
  url: string
  summary: string
  hobbies?: Array<string>
  location: Location
  profiles: Array<Profiles>
}

interface Location {
  address: string
  postalCode: string
  city: string
  countryCode: string
  region: string
}

interface Profiles {
  network: string
  username: string
  url: string
}

interface Work {
  name: string
  position: string
  url: string
  startDate: DateStr
  endDate: DateStr | null
  summary?: string
  highlights: Highlight
  location?: string
  workType?: string
}

type DateStr = string

interface Volunteer {
  organization: string
  position: string
  url: string
  startDate: DateStr
  endDate: DateStr
  summary: string
  highlights: Highlight
}

interface Awards {
  title: string
  date: string
  awarder: string
  summary: string
}

interface Certificates {
  name: string,
  date: DateStr,
  issuer: string,
  url: string
}

interface Publications {
  name: string
  publisher?: string
  releaseDate: DateStr
  url: string
  doi?: string
  summary: string
  authors?: Array<string>
}

interface Education {
  institution: string
  url?: string
  area: string
  studyType: string
  startDate: DateStr
  endDate: DateStr | null
  score?: string
  courses?: Array<string>
}

interface Projects {
  name: string
  isActive: boolean
  isNew?: boolean
  description: string
  highlights: Highlight
  url?: string
  github?: string
}

interface Interests {
  name: string
  keywords: Array<string>
}

type Highlight = Array<String>
