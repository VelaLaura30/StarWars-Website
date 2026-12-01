'use client'
import { useQuery } from '@apollo/client'
import { Chip, Dialog, DialogContent, DialogTitle, Button, DialogActions, Stack, Typography, Skeleton } from '@mui/material'
import { GET_CHARACTER } from '@/graphql/queries'
import { PersonDetailData } from '@/types/swapi'
import { ErrorView } from './StateViews'

export default function CharacterModal({ id, onClose }: { id: string; onClose: () => void }) {
    const { data, loading, error, refetch } = useQuery<PersonDetailData>(GET_CHARACTER, { variables: { id } })
    const p = data?.person

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="char-title">
            <DialogTitle id="char-title">{p?.name ?? 'Cargando…'}</DialogTitle>
            <DialogContent dividers>
                {loading && <Skeleton variant="rounded" height={200} />}
                {error && <ErrorView onRetry={() => refetch()} />}
                {!loading && !error && !p && <Typography>Personaje no encontrado.</Typography>}
                {p && (
                    <Stack spacing={2}>
                        <Typography>Género: {p.gender ?? '—'} · Nacimiento: {p.birthYear ?? '—'}</Typography>
                        <Typography>Ojos: {p.eyeColor ?? '—'} · Cabello: {p.hairColor ?? '—'} · Piel: {p.skinColor ?? '—'}</Typography>
                        <Typography>Altura: {p.height ?? '—'} cm · Masa: {p.mass ?? '—'} kg · Planeta natal: {p.homeworld?.name ?? '—'}</Typography>
                        <Typography variant="h6">Películas</Typography>
                        {p.filmConnection.films.map(f => (
                            <Stack key={f.id} spacing={0.5}>
                                <Typography sx={{ fontWeight: 600 }}>{f.title}</Typography>
                                <Typography variant="body2" color="text.secondary">Director: {f.director}</Typography>
                                <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                                    {f.planetConnection.planets.map(pl => <Chip key={pl.id} size="small" label={pl.name} />)}
                                </Stack>
                            </Stack>
                        ))}
                    </Stack>
                )}
            </DialogContent>
            <DialogActions><Button onClick={onClose}>Cerrar</Button></DialogActions>
        </Dialog>
    )
}