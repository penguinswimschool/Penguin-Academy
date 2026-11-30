// Keep the main subject in view when a photograph is reused in different aspect ratios.
const focalPoints: Record<string, string> = {
  '/academy-instructor-development.jpg': 'object-[50%_32%]',
  '/academy-ssi-learning-community.jpg': 'object-top',
  '/academy-supervised-session.jpg': 'object-[50%_40%]',
}

export function photoFraming(src?: string | null) {
  return focalPoints[src ?? ''] ?? ''
}
