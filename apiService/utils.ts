export enum SortDirection {
  Ascending = "asc",
  Descending = "desc",
}

export interface ISort {
  sort_by: string;
  sort_dir: SortDirection | "";
}

export interface ISearchSortFilter {
  page?: number;
  limit?: number;
  perPage?: number;
  search?: string;
  sort?: ISort | string;
  brandId?: string | number;
  categoryId?: string | number;
  rating?: number;
  status?: string;
}

export const buildQueryString = (
  params: Record<string, string | number | boolean | undefined> = {}
): string => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, String(value));
    }
  });

  const str = searchParams.toString();
  return str ? `?${str}` : "";
};

export const apiQueryGenerator = (params?: ISearchSortFilter): string => {
  if (!params) return "";

  return buildQueryString({
    page: params.page,
    limit: params.limit ?? params.perPage,
    search: params.search,
    sort:
      typeof params.sort === "string"
        ? params.sort
        : params.sort?.sort_by
          ? `${params.sort.sort_by}:${params.sort.sort_dir || "asc"}`
          : undefined,
    brandId: params.brandId,
    categoryId: params.categoryId,
    rating: params.rating,
    status: params.status,
  });
};
