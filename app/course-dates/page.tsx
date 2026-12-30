import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarCheck, CheckCircle, MessageCircle, Users } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import InteriorPageHero from '@/components/InteriorPageHero'
import CourseCalendar from '@/components/CourseCalendar'
import WhatsAppButton from '@/components/WhatsAppButton'
import { courseLinks } from '@/lib/course-navigation'
import { COURSE_DATE_ENQUIRY_URL, WHATSAPP_URL } from '@/lib/approved-course-details'
import { SOCIAL_IMAGE, SOCIAL_IMAGE_METADATA } from '@/lib/social-metadata'

export const metadata: Metadata = {
  title: 'SSI Swim Teacher Course Dates Singapore | Penguin Academy',
  description: 'Penguin Academy runs swim teacher courses every day in Singapore, including weekends. Send your preferred course and date to check availability.',
  alternates: { canonical: 'https://www.swimcoachcertification.com/course-dates' },
  openGraph: { title: 'SSI Swim Teacher Course Dates Singapore', description: 'Swim teacher courses run daily in Singapore. Check availability for your preferred course and date.', url: 'https://www.swimcoachcertification.com/course-dates', type: 'website', images: [SOCIAL_IMAGE_METADATA] },
  twitter: { card: 'summary_large_image', title: 'SSI Swim Teacher Course Dates Singapore', description: 'Swim teacher courses run daily in Singapore. Check availability for your preferred course and date.', images: [SOCIAL_IMAGE] },
}

export default async function CourseDatesPage({ searchParams }: {
  searchParams: Promise<{ course?: string | string[]; visit?: string | string[] }>
}) {
  const { course, visit } = await searchParams
  const selectedCourse = typeof course === 'string'
    ? courseLinks.find(item => item.href === `/courses/${course}`)
    : undefined
  const courseName = selectedCourse?.label
  const isLevelOne = course === 'ssi-swim-teacher-level-1'
  const isBabyVisit = course === 'baby-and-me-swim-teacher' && visit === 'international'
  const candidateSegment = isBabyVisit ? 'international' : undefined
  const availabilityQuestion = isLevelOne
    ? 'Could you confirm the training time and let me know when I could attend the supervised lessons?'
    : 'Could you confirm the time and availability?'
  const enquiryMessage = isBabyVisit
    ? `Hi Penguin Academy, I’ll be in Singapore from [arrival date] to [departure date] for ${courseName}. Which training and supervised lesson dates are available during my visit?`
    : `Hi Penguin Academy, I would like to attend ${courseName} on [preferred date]. ${availabilityQuestion}`
  const enquiryUrl = courseName
    ? `${WHATSAPP_URL}?text=${encodeURIComponent(enquiryMessage)}`
    : COURSE_DATE_ENQUIRY_URL

  const dateDescription = isLevelOne
    ? 'Choose a training day for SSI Swim Teacher Level 1. This is not your certification date. You also need to complete the required learning, evaluations, assessment and supervised teaching.'
    : isBabyVisit
      ? 'Share your arrival and departure dates so we can check which Baby Swim Teacher training and supervised lessons fit your visit.'
      : courseName
        ? `Ask about a weekday or weekend for ${courseName}. We’ll confirm availability and the session time with you.`
        : 'Choose a weekday or weekend and tell us which course you’d like to attend. We’ll confirm availability and the session time with you.'

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main id="main-content">
        <InteriorPageHero eyebrow="Course dates" title="Swim teacher courses run every day in Singapore." description={dateDescription} primaryHref={enquiryUrl} primaryLabel={isBabyVisit ? 'Check dates for my visit' : 'Check my preferred date'} primaryTrackingSource="course_dates_hero" primaryCourseName={courseName} primaryCandidateSegment={candidateSegment} secondaryHref="#course-choice" secondaryLabel="Choose course and view calendar" />
        <section className="bg-[#f6f4ee] py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-3 lg:px-10">
            {[
              { icon: CalendarCheck, title: 'Confirmed dates', text: 'Published sessions show the scheduled training date, time and available capacity.' },
              { icon: Users, title: 'Small cohorts', text: 'Training is structured for 1–8 candidates, supporting focused learning and feedback.' },
              isLevelOne
                ? { icon: MessageCircle, title: 'Plan your supervised lessons', text: 'When you request your training day, tell us which other days you can attend supervised teaching practice.', guide: '/blog/ssi-swim-teacher-level-1-apprenticeship-singapore' }
                : { icon: MessageCircle, title: 'Flexible arrangements', text: 'If no date is listed, contact us to discuss candidate availability and instructor capacity.' },
            ].map(({ icon: Icon, title, text, guide }) => (
              <article key={title} className="rounded-[1.5rem] border border-slate-200 bg-white p-7">
                <Icon className="h-7 w-7 text-teal-700" />
                <h2 className="mt-5 text-xl font-bold text-[#0b2438]">{title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
                {guide && <Link href={guide} className="mt-3 inline-flex py-1 font-semibold text-teal-800 underline underline-offset-4">See the Level 1 apprenticeship requirements</Link>}
              </article>
            ))}
          </div>
        </section>
        <nav id="course-choice" aria-label="Choose a course for your date enquiry" className="scroll-mt-20 mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
          <h2 className="text-2xl font-semibold text-[#0b2438]">
            {courseName ? `Date enquiry: ${courseName}` : 'Which course are you interested in?'}
          </h2>
          <p className="mt-3 text-slate-700">
            Choose a course to update the preferred-date message. The calendar shows all courses, so check the session title before you enquire.
          </p>
          {isLevelOne && (
            <Link href="/courses/ssi-swim-teacher-level-1" className="mt-3 inline-flex font-semibold text-teal-800 underline underline-offset-4">
              Review all Level 1 requirements
            </Link>
          )}
          <ul className="mt-4 flex flex-wrap gap-4">
            {courseLinks.filter(item => item.href.startsWith('/courses/')).map(item => (
              <li key={item.href}>
                <Link
                  href={item.label === courseName && isBabyVisit ? '/course-dates?course=baby-and-me-swim-teacher&visit=international' : `/course-dates?course=${item.href.slice('/courses/'.length)}`}
                  aria-current={item.label === courseName ? 'page' : undefined}
                  className="inline-flex py-2 font-semibold text-teal-800 underline underline-offset-4 aria-[current=page]:text-slate-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <CourseCalendar courseName={courseName} dateEnquiryUrl={enquiryUrl} candidateSegment={candidateSegment} />
        <section className="bg-[#dff5f1] py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <h2 className="text-3xl font-semibold tracking-tight text-[#0b2438]">Before your date is confirmed</h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                { text: 'Choose the course pathway that matches your experience.' },
                { text: 'Share your preferred dates and availability with the Academy.' },
                { text: courseName ? `Review ${courseName} fees and requirements` : 'Compare course fees and requirements', href: selectedCourse?.href ?? '/courses' },
                { text: 'Receive confirmation before making training arrangements.' },
              ].map(step => (
                <div key={step.text} className="flex items-center gap-3 rounded-2xl bg-white p-5 text-slate-700">
                  <CheckCircle aria-hidden="true" className="h-5 w-5 flex-none text-teal-600" />
                  {step.href ? (
                    <Link href={step.href} className="inline-flex min-h-12 items-center font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-600">
                      {step.text}
                    </Link>
                  ) : <span>{step.text}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton courseName={courseName} href={enquiryUrl} candidateSegment={candidateSegment} />
    </div>
  )
}
