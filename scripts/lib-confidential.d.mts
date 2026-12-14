export type ConfidentialTerms = { literals: string[]; regexes: RegExp[] };
export function confidentialTerms(root: string): ConfidentialTerms;
export function confidentialIn(raw: string, terms: ConfidentialTerms): string[];
