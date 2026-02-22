import { clsx } from 'clsx'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx(className, 'inline-flex items-center gap-2')}>
      <img src="/logo.png" alt="" className="h-8 w-auto" />
      <span className="text-lg font-semibold tracking-tight text-gray-950">
        Crawfleet
      </span>
    </span>
  )
}

export function Mark({ className }: { className?: string }) {
  return <img src="/logo.png" alt="" className={clsx(className, 'h-8 w-auto')} />
}
