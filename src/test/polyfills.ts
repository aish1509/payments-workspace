import { TextDecoder, TextEncoder } from 'node:util';

// React Router needs these, and jsdom doesn't include them.
Object.assign(globalThis, { TextDecoder, TextEncoder });
