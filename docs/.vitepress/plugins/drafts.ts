// Mirror cli.utils.constants.is_draft for the page and live search guards.
export function isDraft(metadata: Record<string, unknown> = {}) {
  return Object.entries(metadata).some(([key, value]) =>
    key.toLowerCase() === 'notestatus' &&
    typeof value === 'string' && value.trim().toLowerCase() === 'draft'
  )
}
