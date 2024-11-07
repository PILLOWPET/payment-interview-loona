export const fetchApi = async (
  path: string,
  method: "GET" | "POST" | "PUT" | "DELETE"
): Promise<any> => {
  const response = await fetch(path, {
    method,
  });

  const responseData = await response.json();

  return responseData;
};
