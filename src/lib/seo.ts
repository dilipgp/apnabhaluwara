import { useEffect } from 'react'

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title
    if (!description) return
    const existing = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
    if (existing) existing.content = description
  }, [title, description])
}
