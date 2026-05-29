declare module "react" {
  export type FormEvent<T = Element> = {
    preventDefault(): void;
    currentTarget: T;
    target: T;
  };

  export type ChangeEvent<T = Element> = {
    target: T & {
      value: string;
    };
  };

  export type Dispatch<T> = (value: T) => void;

  export function useState<T>(initialState: T): [T, Dispatch<T>];
  export function useMemo<T>(factory: () => T, deps: unknown[]): T;
}

declare namespace JSX {
  interface IntrinsicElements {
    html: any;
    body: any;
    main: any;
    aside: any;
    nav: any;
    header: any;
    section: any;
    article: any;
    div: any;
    span: any;
    h1: any;
    h2: any;
    p: any;
    form: any;
    label: any;
    br: any;
    input: any;
    button: any;
    strong: any;
    ul: any;
    li: any;
  }
}

// Made with Bob
