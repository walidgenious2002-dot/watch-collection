// Custom email rule: shudhu allowed domain gulo (default: ac.bd ar gmail.com).
// student@iiuc.ac.bd, student@ac.bd, name@gmail.com cholbe, kintu x@evilac.bd cholbe na.
// .env e comma diye alada kore likhte paren: VITE_ALLOWED_EMAIL_DOMAIN=ac.bd,gmail.com
const raw = import.meta.env.VITE_ALLOWED_EMAIL_DOMAIN || 'ac.bd,gmail.com'

export const ALLOWED_DOMAINS = raw
  .split(',')
  .map((d) => d.trim().toLowerCase())
  .filter(Boolean)

// error message e dekhanor jonno
export const ALLOWED_LABEL = ALLOWED_DOMAINS.map((d) => `@${d}`).join(' or ')

export const isAllowedEmail = (email = '') => {
  const domain = email.trim().toLowerCase().split('@')[1]
  if (!domain) return false
  return ALLOWED_DOMAINS.some((d) => domain === d || domain.endsWith(`.${d}`))
}
