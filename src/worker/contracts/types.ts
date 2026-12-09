export type Contracts = typeof import('./index').contracts;
export type Contract = Record<string, (...args: never[]) => unknown>;
export type ContractName = keyof Contracts;
