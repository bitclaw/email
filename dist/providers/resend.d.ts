import type { Result } from '../result.js';
import type { SendEmailOptions, SendEmailResult } from '../types.js';
import { BaseEmailProvider } from './base.js';
export declare class ResendProvider extends BaseEmailProvider {
    private client;
    private getClient;
    send(options: SendEmailOptions): Promise<Result<SendEmailResult>>;
    getProviderName(): string;
}
//# sourceMappingURL=resend.d.ts.map