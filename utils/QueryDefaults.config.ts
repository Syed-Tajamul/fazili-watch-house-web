import type { DefaultOptions } from "@tanstack/react-query";

export const DefaultQueryOptions = (): DefaultOptions<Error> => ({
  queries: {
    retry: 1,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  },
});
