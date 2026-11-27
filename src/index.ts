// Provider factory

// Config helpers
export { createEmailConfigFromEnv, createMailpitConfig } from './config.js';
// Error codes
export { EMAIL_ERROR_CODES } from './errors.js';
export type { CreateEmailProviderOptions } from './providers/base.js';
export { BaseEmailProvider, createEmailProvider } from './providers/base.js';
// Provider classes
export { ResendProvider } from './providers/resend.js';
export { SmtpProvider } from './providers/smtp.js';
// Render
export { renderReactEmail } from './render.js';
export type { Err, Ok, Result } from './result.js';
// Result utilities
export { err, isErr, isOk, ok } from './result.js';
// Types
export type {
  EmailConfig,
  EmailProvider,
  EmailProviderType,
  SendEmailOptions,
  SendEmailResult
} from './types.js';
