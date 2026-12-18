import { z } from 'zod';

export const BACKUP_FORMAT_ID = 'studysphere-backup';

export const studyBackupSchema = z.object({
  format: z.literal(BACKUP_FORMAT_ID, {
    message: 'This file is not a valid StudySphere backup.',
  }),
  version: z.number().int().positive().optional(),
  exportedAt: z.string().optional(),
  data: z.record(z.string(), z.unknown()),
});

export const flashcardDraftSchema = z.object({
  deck: z.string().trim().min(1).max(60).default('General'),
  front: z.string().trim().min(1, 'Enter the question/term for the front of the card.').max(300),
  back: z.string().trim().min(1, 'Enter the answer/definition for the back of the card.').max(600),
});

export const noteSubmissionSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters.').max(140),
  authorName: z.string().trim().min(2, 'Enter an author name.').max(80),
  summary: z.string().trim().max(400).optional(),
  contentMarkdown: z.string().trim().max(25_000).optional(),
  confirmedOriginal: z.literal(true, { message: 'Confirm the material is original or openly licensed.' }),
});

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(80),
  email: z.string().trim().email('Enter a valid email address.').max(120),
  message: z.string().trim().min(8, 'Message must be at least 8 characters.').max(2500),
});
