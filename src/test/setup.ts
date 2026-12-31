import '@testing-library/jest-dom';
import { mockServer } from '../api/mockServer';

beforeEach(() => mockServer.reset({ delay: 0 }));
