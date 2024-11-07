const BASE_URL = "http://localhost:3000/api";

export const fetchApi = async (
  path: string,
  method: "GET" | "POST" | "PUT" | "DELETE"
): Promise<any> => {
  const response = await fetch(`${BASE_URL}/${path}`, {
    method,
  });

  const responseData = await response.json();

  return responseData;
};
