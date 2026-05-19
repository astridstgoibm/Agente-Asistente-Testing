declare module "react" {
  export type FormEvent<T = Element> = {
    preventDefault(): void;
    currentTarget: T;
    target: T;
  };

  export type Dispatch<T> = (value: T) => void;

  export function useState<T>(initialState: T): [T, Dispatch<T>];
}

declare namespace JSX {
  interface IntrinsicElements {
    html: any;
    body: any;
    main: any;
    h1: any;
    h2: any;
    p: any;
    section: any;
    form: any;
    div: any;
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
