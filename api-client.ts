// api-client.js
export async function callApi(token: any, path: any, options: any = {}) {
  const res = await fetch(
    `${process.env.API_URL}${path}`,
    {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    },
  );

  if (!res.ok) {
    throw new Error(await res.text());
  }

  return res.json();
}
