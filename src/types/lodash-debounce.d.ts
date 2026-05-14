declare module "lodash/debounce" {
  type DebouncedFunction<TArgs extends readonly unknown[]> = ((
    ...args: TArgs
  ) => void) & {
    cancel: () => void;
    flush: () => void;
  };

  export default function debounce<TArgs extends readonly unknown[]>(
    func: (...args: TArgs) => void,
    wait?: number
  ): DebouncedFunction<TArgs>;
}
