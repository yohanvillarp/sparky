import type { ReactNode } from 'react'
import { StudioNavbar } from './StudioNavbar'

interface StudioShellProps {
  children: ReactNode
}

export function StudioShell({ children }: StudioShellProps) {
  return (
    <div className="studio-root flex min-h-screen flex-col">
      <StudioNavbar />
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-5 py-8 sm:px-8 sm:py-10">
        {children}
      </main>
    </div>
  )
}
