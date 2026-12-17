/** True when the address (or bare domain) is on a listed disposable domain, including subdomains of one. */
export declare function isDisposable(emailOrDomain: string): boolean;
/** Every listed domain, lowercase. */
export declare const domains: ReadonlySet<string>;
/** Date of the list in this version, YYYY-MM-DD. */
export declare const updated: string;
export declare const count: number;
/** New domains reach the list after this many days. */
export declare const delayDays: number;
/** Where to check new domains in real time. */
export declare const realtime: string;
declare const _default: { isDisposable: typeof isDisposable; domains: typeof domains; updated: string; count: number; delayDays: number; realtime: string };
export default _default;
