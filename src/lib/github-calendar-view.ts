import type { CombinedContributionDay, CombinedContributionResult } from './github-contributions.ts'

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })

export const formatCalendarDate = (date: string) => dateFormat.format(new Date(date))

export function contributionDayLabel(day: CombinedContributionDay) {
  const total = `${day.contributionCount.toLocaleString('en-US')} ${day.contributionCount === 1 ? 'contribution' : 'contributions'} on ${formatCalendarDate(day.date)}`
  const breakdown = day.accounts.map((account) => `${account.login}: ${account.count.toLocaleString('en-US')}`).join(' · ')
  return `${total} · ${breakdown}`
}

export function calendarMonths(calendar: NonNullable<CombinedContributionResult['calendar']>) {
  return calendar.weeks.flatMap((week, weekIndex) => {
    const firstOfMonth = week.contributionDays.find((day) => day.date.endsWith('-01'))
    const date = firstOfMonth?.date ?? (weekIndex === 0 ? week.contributionDays[0].date : null)
    return date ? [{ label: monthFormat.format(new Date(date)), weekIndex }] : []
  }).map((month, index, labels) => ({
    ...month,
    span: Math.min(3, (labels[index + 1]?.weekIndex ?? calendar.weeks.length) - month.weekIndex),
  })).filter((month) => month.span >= 2)
}
