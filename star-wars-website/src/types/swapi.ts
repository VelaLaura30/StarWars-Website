export interface PersonSummary { id: string; name: string; gender: string | null; birthYear: string | null }
export interface CharactersData {
  allPeople: {
    totalCount: number
    pageInfo: { hasNextPage: boolean; endCursor: string | null }
    people: PersonSummary[]
  }
}
export interface Planet { id: string; name: string }
export interface Film { id: string; title: string; director: string; planetConnection: { planets: Planet[] } }
export interface PersonDetail extends PersonSummary {
  eyeColor: string | null; hairColor: string | null; skinColor: string | null
  height: number | null; mass: number | null
  homeworld: { name: string } | null
  filmConnection: { films: Film[] }
}
export interface PersonDetailData { person: PersonDetail | null }