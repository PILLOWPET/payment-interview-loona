const BASE_URL = "http://localhost:3000/api";

export const fetchApi = async (
  path: string,
  method: "GET" | "POST" | "PUT" | "DELETE",
  body?: unknown
): Promise<unknown> => {
  const response = await fetch(`${BASE_URL}/${path}`, {
    method,
    body: body ? JSON.stringify(body) : undefined,
  });

  const responseData = await response.json();

  return responseData;
};
