import type { Result } from '../result.js';
import type { SendEmailOptions, SendEmailResult } from '../types.js';
import { BaseEmailProvider } from './base.js';
export declare class SmtpProvider extends BaseEmailProvider {
    private transporter;
    private getTransporter;
    send(options: SendEmailOptions): Promise<Result<SendEmailResult>>;
    getProviderName(): string;
}
//# sourceMappingURL=smtp.d.ts.map