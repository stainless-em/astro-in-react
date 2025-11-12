import type { AstroGlobal } from "astro";
import { createContext, createElement, useContext } from "react";
import Text from "./Text.astro";
import type { AstroComponentFactory } from "astro/runtime/server/index.js";

const AstroComponentContext = createContext<AstroGlobal | undefined>(undefined);

function AstroComponent<T extends AstroComponentFactory>({
  component,
  props,
}: {
  component: T;
  props: Parameters<T>[0];
}) {
  const Astro = useContext(AstroComponentContext);
  if (!Astro)
    throw new Error("AstroComponent must be inside AstroComponentContext");
  const globalMap = ((
    globalThis as Record<symbol, WeakMap<Request, unknown[]>>
  )[Symbol.for("astro:component-children")] ??= new WeakMap());
  const localMap = globalMap.get(Astro.request) ?? [];
  globalMap.set(Astro.request, localMap);
  return createElement(
    "astro-render-component",
    null,
    String(localMap.push({ component, props }) - 1)
  );
}

function SomeComponent() {
  return (
    <h1>
      This is SSR React, but <AstroComponent component={Text} props={{}} />
    </h1>
  );
}

export default function ReactComponent({ astro }: { astro: AstroGlobal }) {
  return (
    <AstroComponentContext value={astro}>
      <SomeComponent />
    </AstroComponentContext>
  );
}
