export default async function handler(req, res) {
  const {
    country = "us",
    category = "general",
    searchQuery,
    page = 1,
    pageSize = 6
  } = req.query;

  let url;

  if (searchQuery) {
    url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(
      searchQuery
    )}&language=en&page=${page}&pageSize=${pageSize}`;
  } else {
    url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&page=${page}&pageSize=${pageSize}`;
  }

  try {
    const response = await fetch(url, {
      headers: {
        "X-Api-Key": process.env.NEWS_API_KEY
      }
    });

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}

