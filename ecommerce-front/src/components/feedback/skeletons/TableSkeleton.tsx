import ContentLoader from "react-content-loader";

const TableSkeleton = () => {
  // Match the three order columns with four placeholder rows.
  const rows = Array.from({ length: 4 }, (_, index) => {
    const y = 76 + index * 50;

    return (
      <g key={index}>
        <rect x="32" y={y} rx="4" ry="4" width="100" height="16" />
        <rect x="230" y={y} rx="4" ry="4" width="350" height="16" />
        <rect x="820" y={y} rx="4" ry="4" width="130" height="16" />
        <rect x="0" y={y + 34} width="1000" height="1" />
      </g>
    );
  });

  return (
    <ContentLoader
      speed={2}
      viewBox="0 0 1000 280"
      backgroundColor="#f3f4f6"
      foregroundColor="#ffffff"
    >
      <rect x="32" y="24" rx="4" ry="4" width="135" height="18" />
      <rect x="230" y="24" rx="4" ry="4" width="65" height="18" />
      <rect x="820" y="24" rx="4" ry="4" width="120" height="18" />
      {rows}
    </ContentLoader>
  );
};

export default TableSkeleton;
