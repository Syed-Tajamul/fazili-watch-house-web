"use client";

import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { initializeAxios } from "@/services/axiosService";
import type { ReactChildren } from "@/types";
import { DefaultQueryOptions } from "@/utils/QueryDefaults.config";

initializeAxios();

const QueryWrapper: React.FC<ReactChildren> = ({ children }) => {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: DefaultQueryOptions(),
      })
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

export default QueryWrapper;
