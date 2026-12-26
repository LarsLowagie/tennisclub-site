import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { LEVELS } from '../lib/levels'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { day, positiveInteger, price, slug, startTime } from './fields'

// A weekly lesson. It has one level, so a player can filter on it, and one or more trainers.
export const Lessons: CollectionConfig = {
  slug: 'lessons',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'level', 'day', 'startTime'] },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slug,
    { name: 'level', type: 'select', required: true, options: LEVELS.map(({ value, label }) => ({ value, label })) },
    day,
    startTime,
    { name: 'endTime', type: 'text', required: true, admin: { description: 'Use the 24-hour clock, for example 19:30.' } },
    { ...price, admin: { description: 'In euros, for one lesson. Paid at the clubhouse.' } } as typeof price,
    { name: 'groupSize', type: 'number', required: true, min: 1, validate: positiveInteger },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'bring', label: 'What to bring', type: 'textarea' },
    // Where the lesson is given.
    { name: 'court', type: 'relationship', relationTo: 'clinics' },
    // Many-to-many: a lesson can have several trainers, and a trainer gives several lessons. The link
    // is stored once, here; the trainer reads it back with a join (Trainers.ts).
    { name: 'trainers', type: 'relationship', relationTo: 'trainers', hasMany: true, required: true },
  ],
}
