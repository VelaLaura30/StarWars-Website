'use client'
import { Container, Typography } from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import CharacterList from '@/components/CharacterList'
import CharacterModal from '@/components/CharacterModal'

function Home() {
  const router = useRouter()
  const selected = useSearchParams().get('character')

  return (
    <Container sx={{ py: 4 }} component="main">
      <Typography variant="h3" component="h1" sx={{ mb: 3 }}>Star Wars Fans</Typography>
      <CharacterList onSelect={id => router.push(`/?character=${encodeURIComponent(id)}`, { scroll: false })} />
      {selected && <CharacterModal id={selected} onClose={() => router.push('/', { scroll: false })} />}
    </Container>
  )
}

export default function Page() {
  return <Suspense><Home /></Suspense>
}