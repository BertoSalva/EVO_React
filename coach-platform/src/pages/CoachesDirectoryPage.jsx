import React, { useMemo } from 'react'
import { PageShell } from '@/components/layout/PageShell'
import { CoachDirectory } from '@/features/home/CoachDirectory'
import { useCoachList } from '@/hooks/useCoachList'
import { useShortlist } from '@/hooks/useShortlist'

export function CoachesDirectoryPage() {
  const { coaches, sample } = useCoachList()
  const shortlist = useShortlist()
  const savedIds = useMemo(() => shortlist.ids, [shortlist.ids])

  return (
    <PageShell>
      <CoachDirectory
        coaches={coaches}
        sample={sample}
        savedIds={savedIds}
        onToggleSave={shortlist.toggle}
      />
    </PageShell>
  )
}
