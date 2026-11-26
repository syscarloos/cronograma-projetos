export interface ISession {
  id: number
  name: string
  room: string
}

export interface IShift { // turnos
  name: string
  times: string[]
}

export interface IDateSchedule {
  dayMonth: string
  fullDate: string
  dayPeriod: string
  shifts: IShift[]
  sessions: ISession[]
}

export interface IProject {
  id: number
  title: string
  description: string
  period: string
  date: IDateSchedule
  authors: string[]
  evaluators: {
    home: {
      label: string
      names: string[]
    },
    invited: {
      label: string
      names: string[]
    },
    chair: {
      label: string
      names: string[]
    }
  }
  tags: string[]
  session: ISession
  time: string
  location: string
}