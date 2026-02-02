import { mergeTests } from '@playwright/test';
import {test as heirRequest} from './heirRequest.fixture';

export const test = mergeTests(heirRequest);
