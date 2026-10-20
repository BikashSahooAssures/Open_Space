import content from './portfolio.json';
import type { Portfolio } from '../types/portfolio';

// A single typed source of truth; components contain presentation, not resume data.
export const portfolio: Portfolio = content;
