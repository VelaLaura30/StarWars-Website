'use client'
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client'
import { ReactNode } from 'react'

const client = new ApolloClient({
  uri: 'https://swapi-graphql.netlify.app/graphql',
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          allPeople: {
            keyArgs: false,
            merge(existing, incoming) {
              return {
                ...incoming,
                people: [...(existing?.people ?? []), ...incoming.people],
              }
            },
          },
        },
      },
    },
  }),
})

export default function Providers({ children }: { children: ReactNode }) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>
}