import type { ComponentType } from "react";

/** What a component has to say about itself to get a page. A new component is one of these and a registry line. */
export type ComponentDoc = {
  importCode: string;
  /** The component taken apart, on <Exploder>. */
  Anatomy: ComponentType;
  Playground: ComponentType;
  /** Said above the playground, when its component cannot be moved around. */
  playgroundText?: string;
  examples: { id: string; title: string; text: string; Demo: ComponentType; source: string; wide?: boolean }[];
  /** `match` are values of KeyboardEvent.key; every row is tried by the component's ui.spec.ts. */
  keys: { caps: string[]; match: string[]; does: string }[];
  /** A live instance to type on. */
  Keyboard: ComponentType;
  api: { part: string; text: string; props: [name: string, type: string, does: string][] }[];
  attributes: [attribute: string, when: string][];
};
