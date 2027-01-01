# Match the schema and queries to the seed data

## Goal

Rename the mismatched schema fields to the names used in the seeded content, so the Studio and the app can read it. The 141 documents in `production` stay as they are.

## Skills read

None yet. Read the schema and TypeGen guidance in `sanity-best-practices` before editing.

## Inspected

- `seed.ndjson`, `videos.json` and the imported documents
- `studio/schemaTypes/`, `sanity/lib/queries.ts`, `sanity.types.ts`
- `components/course/` and `app/design-system/page.tsx`, for the props that use these values

## Schema changes

| Type | Now | Becomes |
| --- | --- | --- |
| `lesson` | `durationSeconds` | `duration`, still whole seconds and required |
| `lesson` | `poster` | `thumbnail` |
| `course` | `outcomes` | `learningOutcomes` |
| object type | `outcome` | `learningOutcome` |
| `instructor` | `expertise`, one line of text | `expertise`, a list of short strings, at least one, no duplicates |
| outcome `icon` | 10 choices | the same 10, plus `puzzle` |

## Decisions and assumptions

1. **Queries:** return `thumbnail`, `learningOutcomes` and the `expertise` list under their new names.
2. **Duration:** queries return `"durationSeconds": duration`, and course totals sum `duration`. The UI components already take `durationSeconds`, which keeps the unit clear, so they do not change.
3. **Instructor card:** it keeps its one-line `expertise` prop. The pages that use it are not built yet, and will join the list when they are.
4. **SQL injection lesson:** left alone, with its dead video and no thumbnail.

## Files

- `studio/schemaTypes/documents/lesson.ts`, `course.ts`, `instructor.ts`
- `studio/schemaTypes/objects/outcome.ts`, renamed to `learning-outcome.ts`
- `studio/schemaTypes/index.ts`
- `sanity/lib/queries.ts`
- `sanity.types.ts`, regenerated

## Changes to the live Sanity project

Run `sanity schemas deploy` so the deployed schema matches. This updates the schema only. No documents are imported, edited or deleted, and the Studio application is not deployed.

## Security

No change to tokens, dataset visibility or the server and client boundaries.

## Acceptance criteria

- No old field name remains in the schema, and the queries read none of them.
- All 141 documents validate against the schema, with no unknown fields.
- Live queries return a duration for all 120 lessons, a thumbnail for 119, and learning outcomes for all 10 courses.
- Document counts are unchanged.

## Checks

- **Studio:** `npm run typecheck`, `npx sanity schemas validate`, `npm run typegen`, `npx sanity documents validate`, `npm run build`
- **App:** `npx tsc --noEmit`, `npm run lint`, `npm run build`
- **Live data:** run the updated queries read only through the Sanity CLI

## Manual test

1. In `studio/`, run `npm run dev` and open `http://localhost:3333`.
2. Open a lesson. Its duration and thumbnail are filled in, with no unknown field warning.
3. Open a course. Its learning outcomes are listed with their icons.
4. Open an instructor. Expertise is a list.
