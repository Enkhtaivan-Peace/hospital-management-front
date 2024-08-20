export function generateQuery(payload: any) {
  const queryParams = Object.entries(payload)
    .map(([key, value]) => {
      if (value) {
        if (key === "search") {
          console.log("search value: ", value);
          return `search=${value}&searchField=${payload.fieldName}`;
        }
        if (
          key === "page" ||
          key === "limit" ||
          key === "sort" ||
          key === "diagnoseId"
        ) {
          return `${key}=${value}`;
        }

        if (key === "filter") {
          console.log(key, value);
          const { type, val } = value as { type: string; val: string };
          return `${type}=${val}`;
        }
      }
      return null;
    })
    .filter(Boolean)
    .join("&");

  return queryParams ? `?sort=-createdAt&${queryParams}` : "";
}
