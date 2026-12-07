// GENERATED from brand/illustration by scripts/build-illustration-registry.mjs. Do not edit.
export type IllustrationKind = 'pictogram' | 'spot';
export interface IllustrationEntry {
  readonly kind: IllustrationKind;
  readonly viewBox: string;
  readonly flipRtl: boolean;
  load(): Promise<string>;
}
export declare const illustrations: Readonly<Record<string, IllustrationEntry>>;
