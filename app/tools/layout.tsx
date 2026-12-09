import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: { template: '%s · Levanta', default: 'Herramientas · Levanta' },
}

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children
}
