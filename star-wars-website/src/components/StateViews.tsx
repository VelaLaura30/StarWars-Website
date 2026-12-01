import { Alert, Button, Skeleton, Stack, Typography } from '@mui/material'

export const LoadingView = () => (
  <Stack spacing={1} aria-busy="true" aria-label="Cargando">
    {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} variant="rounded" height={72} />)}
  </Stack>
)
export const ErrorView = ({ onRetry }: { onRetry: () => void }) => (
  <Alert severity="error" action={<Button color="inherit" onClick={onRetry}>Reintentar</Button>}>
    No se pudo cargar la información.
  </Alert>
)
export const EmptyView = () => <Typography align="center" color="text.secondary">No se encontraron personajes.</Typography>