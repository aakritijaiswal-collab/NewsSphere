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
        "X-Api-Key": process.env.d716a8a895a1429b9f98b07b0721e015
      }
    });

    const data = await response.json();

    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch news"
    });
  }
}

