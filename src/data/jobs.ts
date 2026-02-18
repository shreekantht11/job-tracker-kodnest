export type { WorkMode, Experience, Source, Job } from './types';

import { jobsPart1 } from './jobs-part1';
import { jobsPart2 } from './jobs-part2';
import type { Job } from './types';

export const jobs: Job[] = [...jobsPart1, ...jobsPart2];
