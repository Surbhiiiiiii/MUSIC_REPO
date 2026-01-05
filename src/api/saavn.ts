const BASE_URL = "https://saavn.sumit.co/api";

export const searchSongs = async (query: string, page = 1) => {
  const res = await fetch(`${BASE_URL}/search/songs?query=${query}&page=${page}`);
  return res.json();
};

export const getSongById = async (id: string) => {
  const res = await fetch(`${BASE_URL}/songs/${id}`);
  return res.json();
};
