import { z } from 'zod'

export const interviewRequestSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required.').min(2, 'Full name must be at least 2 characters.').max(60, 'Full name must be 60 characters or fewer.'),
  email: z.string().trim().min(1, 'Email is required.').email('Enter a valid email address.'),
  company: z.string().trim().max(80, 'Company must be 80 characters or fewer.'),
  message: z.string().trim().min(1, 'Message is required.').min(20, 'Message must be at least 20 characters.').max(500, 'Message must be 500 characters or fewer.'),
})

export type InterviewRequest = z.infer<typeof interviewRequestSchema>
