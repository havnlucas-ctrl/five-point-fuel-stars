import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route as ShopRoute } from "@/routes/shop";
import { Route as CartRoute } from "@/routes/cart";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

 for (const path of ["/blends", "/terms", "/privacy"]) {
 it(`matches the dedicated ${path} page`, () => {
 const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
 expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
 });
}

// The shop page was removed: old /shop and /cart links must land on the blends catalog.
for (const [name, route] of [["/shop", ShopRoute], ["/cart", CartRoute]] as const) {
 it(`redirects ${name} to /blends`, async () => {
  const beforeLoad = route.options.beforeLoad;
  expect(beforeLoad).toBeDefined();
  let caught: { options?: { to?: unknown; statusCode?: unknown } } | undefined;
  try {
   await beforeLoad?.({} as never);
  } catch (error) {
   caught = error as { options?: { to?: unknown; statusCode?: unknown } };
  }
  expect(caught?.options?.to).toBe("/blends");
  expect(caught?.options?.statusCode).toBe(301);
 });
}
