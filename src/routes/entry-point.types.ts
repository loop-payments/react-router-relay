import type { EntryPoint, EntryPointComponent, EntryPointProps } from "react-relay";
import type { LoaderFunctionArgs, Params, ShouldRevalidateFunction } from "react-router-dom";
import type { OperationType } from "relay-runtime";

export type BaseEntryPointComponent = EntryPointComponent<
  Record<string, OperationType>,
  Record<string, EntryPoint<any, any> | undefined>
>;

// react-relay constrains entry point params to `Record<string, unknown>`, which
// interfaces don't satisfy because they lack an implicit index signature. Using
// a type alias, and re-mapping the `LoaderFunctionArgs` interface, satisfies it.
export type EntryPointParams<PreloaderContext> = {
  [K in keyof LoaderFunctionArgs]: LoaderFunctionArgs[K];
} & {
  request: Request;
  params: Params;
  preloaderContext: PreloaderContext;
};

export interface SimpleEntryPoint<
  Component = BaseEntryPointComponent,
  PreloaderContext = undefined,
> extends EntryPoint<Component, EntryPointParams<PreloaderContext>> {
  // If you define a handle on your entrypoint we will propagate it to the
  // corresponding route.
  handle?: unknown;
  // If you define shouldRevalidate on your entrypoint we will propagate it to
  // the corresponding route.
  shouldRevalidate?: ShouldRevalidateFunction;
}

export type SimpleEntryPointProps<
  Queries extends Record<string, OperationType>,
  ExtraProps = Record<string, never>,
> = EntryPointProps<Queries, Record<string, EntryPoint<any, any> | undefined>, any, ExtraProps>;

export interface PreloaderContextProvider<T> {
  getPreloaderContext(): T;
}
