import * as React from 'react'
import { cn } from '../../lib/utils'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5',
        className,
      )}
      {...props}
    />
  )
}
