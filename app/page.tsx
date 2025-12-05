import { redirect } from 'next/navigation'
import { mockProject } from '@/lib/mock-data'

export default function Home() {
  redirect(`/${mockProject.slug}`)
}
