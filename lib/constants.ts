import { type Status } from './types'
import {
  Circle,
  CircleDot,
  PlayCircle,
  CheckCircle2,
  type LucideIcon
} from 'lucide-react'

export const STATUS_CONFIG: Record<Status, {
  label: string
  color: string
  bgColor: string
  textColor: string
  borderColor: string
  icon: LucideIcon
}> = {
  backlog: {
    label: 'Backlog',
    color: '#94a3b8',
    bgColor: 'bg-slate-100 dark:bg-slate-900',
    textColor: 'text-slate-700 dark:text-slate-300',
    borderColor: 'border-slate-300',
    icon: Circle,
  },
  todo: {
    label: 'To Do',
    color: '#3b82f6',
    bgColor: 'bg-blue-100 dark:bg-blue-950',
    textColor: 'text-blue-700 dark:text-blue-300',
    borderColor: 'border-blue-300',
    icon: CircleDot,
  },
  in_progress: {
    label: 'In Progress',
    color: '#f59e0b',
    bgColor: 'bg-amber-100 dark:bg-amber-950',
    textColor: 'text-amber-700 dark:text-amber-300',
    borderColor: 'border-amber-300',
    icon: PlayCircle,
  },
  done: {
    label: 'Done',
    color: '#10b981',
    bgColor: 'bg-emerald-100 dark:bg-emerald-950',
    textColor: 'text-emerald-700 dark:text-emerald-300',
    borderColor: 'border-emerald-300',
    icon: CheckCircle2,
  },
}
