export function generateQuery(payload: any) {
  const queryParams = Object.entries(payload)
    .map(([key, value]) => {
      if (value) {
        if (key === "search") {
          console.log("search value: ", value);
          return `search=${value}&searchField=${payload.fieldName}`;
        }

        if (key === "page" || key === "limit" || key === "diagnoseId") {
          return `${key}=${value}`;
        }

        if (key === "filter") {
          const filterParams = Object.entries(value)
            .filter(([, filterValue]) => filterValue !== null)
            .map(([filterKey, filterValue]) => `${filterKey}:${filterValue}`)
            .join(", ");
          return `filter=(${filterParams})`;
        }
      }
      return null;
    })
    .filter(Boolean)
    .join("&");

  const sort = payload?.sort ?? "createdAt";
  return queryParams ? `?sort=-${sort}&${queryParams}` : "";
}
