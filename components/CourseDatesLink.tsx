'use client'

import type { ComponentProps } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { courseLinks } from '@/lib/course-navigation'

export default function CourseDatesLink(props: Omit<ComponentProps<typeof Link>, 'href'>) {
  const pathname = usePathname()
  const course = courseLinks.find(item => item.href === pathname && item.href.startsWith('/courses/'))
  const href = course ? `/course-dates?course=${encodeURIComponent(course.href.slice('/courses/'.length))}` : '/course-dates'
  return <Link {...props} href={href} />
}
