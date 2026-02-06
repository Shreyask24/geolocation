function generateMockData(count = 5000) {
  const statuses = ["Active", "Inactive", "Completed"];

  return Array.from({ length: count }).map((_, i) => ({
    id: String(i + 1),
    projectName: `Project ${i + 1}`,
    latitude: +(Math.random() * 180 - 90).toFixed(6),
    longitude: +(Math.random() * 360 - 180).toFixed(6),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    lastUpdated: new Date(
      Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 365,
    ).toISOString(),
  }));
}

const DATA = generateMockData(5000);

export async function fetchProjects(page, limit) {
  await new Promise((r) => setTimeout(r, 300)); // simulate network delay

  const start = (page - 1) * limit;
  const rows = DATA.slice(start, start + limit);

  return {
    total: DATA.length,
    rows,
  };
}
