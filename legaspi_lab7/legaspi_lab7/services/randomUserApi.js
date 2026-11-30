const API_URL = 'https://randomuser.me/api/';

export async function fetchRandomUser() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const data = await response.json();
  const user = data.results?.[0];

  if (!user) {
    throw new Error('The API did not return a user.');
  }

  return user;
}