import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// Someone who gives lessons at the club.
export const Trainers: CollectionConfig = {
  slug: 'trainers',
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'speciality', type: 'text', required: true, admin: { description: 'A few words, for example: Serve and volley.' } },
    { name: 'about', type: 'textarea', required: true },
    // The reverse side of the many-to-many: the lessons this trainer gives, read from each lesson's
    // "trainers" field. Nothing is stored here, so the two sides can never disagree.
    { name: 'lessons', type: 'join', collection: 'lessons', on: 'trainers' },
  ],
}
