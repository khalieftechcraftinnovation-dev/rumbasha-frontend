import { Navigate, useParams } from 'react-router-dom'

import { STORIES, STORY_ALIASES, UPCOMING_STORIES } from '@/content/alumni'
import NotFoundPage from '@/pages/landing/not-found'

import PublishedStory from './components/PublishedStory'
import UpcomingStory from './components/UpcomingStory'

export default function AlumniStoryPage() {
  const { slug } = useParams()

  if (STORY_ALIASES[slug]) return <Navigate to={`/alumni/${STORY_ALIASES[slug]}`} replace />
  if (STORIES[slug]) return <PublishedStory story={STORIES[slug]} />
  if (UPCOMING_STORIES.includes(slug)) return <UpcomingStory slug={slug} />
  return <NotFoundPage overlay />
}
