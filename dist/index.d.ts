export { createEmailConfigFromEnv, createMailpitConfig } from './config.js';
export { EMAIL_ERROR_CODES } from './errors.js';
export type { CreateEmailProviderOptions } from './providers/base.js';
export { BaseEmailProvider, createEmailProvider } from './providers/base.js';
export { ResendProvider } from './providers/resend.js';
export { SmtpProvider } from './providers/smtp.js';
export { renderReactEmail } from './render.js';
export type { Err, Ok, Result } from './result.js';
export { err, isErr, isOk, ok } from './result.js';
export type { EmailConfig, EmailProvider, EmailProviderType, SendEmailOptions, SendEmailResult } from './types.js';
//# sourceMappingURL=index.d.ts.map