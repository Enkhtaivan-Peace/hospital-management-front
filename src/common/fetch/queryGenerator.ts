export function generateQuery(payload: any) {
  const queryParams = Object.entries(payload)
    .map(([key, value]: any) => {
      if (value) {
        if (key === "search") {
          console.log("search value: ", value);
          return `search=${value}&searchField=${payload.fieldName}`;
        }

        if (
          key === "page" ||
          key === "limit" ||
          key === "diagnoseId" ||
          key === "diagnoseEuropeId" ||
          key === "withExtra"
        ) {
          return `${key}=${value}`;
        }

        if (key === "filter") {
          if (value?.type === "" || value?.val === "") return;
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
