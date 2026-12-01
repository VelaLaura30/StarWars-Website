import { gql } from '@apollo/client'

export const GET_CHARACTERS = gql`
  query GetCharacters($first: Int, $after: String) {
    allPeople(first: $first, after: $after) {
      totalCount
      pageInfo { hasNextPage endCursor }
      people { id name gender birthYear }
    }
  }
`

export const GET_CHARACTER = gql`
  query GetCharacter($id: ID) {
    person(id: $id) {
      id name gender birthYear eyeColor hairColor skinColor height mass
      homeworld { name }
      filmConnection {
        films {
          id title director
          planetConnection { planets { id name } }
        }
      }
    }
  }
`