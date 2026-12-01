'use client'
import { useQuery } from '@apollo/client'
import { Box, Button, Card, CardActions, CardContent, TextField, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { GET_CHARACTERS } from '@/graphql/queries'
import { CharactersData } from '@/types/swapi'
import { useDebounce } from '@/hooks/useDebounce'
import { EmptyView, ErrorView, LoadingView } from './StateViews'

export default function CharacterList({ onSelect }: { onSelect: (id: string) => void }) {
  const [search, setSearch] = useState('')
  const debounced = useDebounce(search)
  const { data, loading, error, refetch, fetchMore } =
    useQuery<CharactersData>(GET_CHARACTERS, { variables: { first: 12 }, notifyOnNetworkStatusChange: true })

  const people = useMemo(
    () => (data?.allPeople.people ?? []).filter(p => p.name.toLowerCase().includes(debounced.toLowerCase())),
    [data, debounced]
  )

  if (error) return <ErrorView onRetry={() => refetch()} />
  const pageInfo = data?.allPeople.pageInfo

  return (
    <>
      <TextField label="Buscar por nombre" fullWidth value={search}
        onChange={e => setSearch(e.target.value)} sx={{ mb: 3 }} />
      {loading && !data ? <LoadingView /> : people.length === 0 ? <EmptyView /> : (
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
          {people.map(p => (
            <Card key={p.id}>
              <CardContent>
                <Typography variant="h6">{p.name}</Typography>
                <Typography color="text.secondary">{p.gender ?? '—'} · {p.birthYear ?? '—'}</Typography>
              </CardContent>
              <CardActions>
                <Button variant="contained" onClick={() => onSelect(p.id)}>Ver detalle</Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}
      {pageInfo?.hasNextPage && (
       <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Button variant="outlined" disabled={loading}
            onClick={() => fetchMore({ variables: { after: pageInfo.endCursor } })}>
            {loading ? 'Cargando…' : 'Cargar más'}
          </Button>
        </Box>
      )}
    </>
  )
}