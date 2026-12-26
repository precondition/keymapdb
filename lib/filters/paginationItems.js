const ALL_PAGES_THRESHOLD = 9;
const PAGES_EACH_SIDE = 2;
const EDGE_WINDOW_SIZE = PAGES_EACH_SIDE * 2 + 1;

function range(start, end) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

module.exports = (currentPage, totalPages) => {
  const total = Number(totalPages);
  if (!Number.isInteger(total) || total <= 1) {
    return [];
  }

  if (total <= ALL_PAGES_THRESHOLD) {
    return range(1, total);
  }

  const current = Math.min(Math.max(Number(currentPage) || 1, 1), total);

  if (current <= PAGES_EACH_SIDE + 1) {
    return [...range(1, EDGE_WINDOW_SIZE), null, total];
  }

  if (current >= total - PAGES_EACH_SIDE) {
    return [1, null, ...range(total - EDGE_WINDOW_SIZE + 1, total)];
  }

  return [
    1,
    null,
    ...range(current - PAGES_EACH_SIDE, current + PAGES_EACH_SIDE),
    null,
    total,
  ];
};