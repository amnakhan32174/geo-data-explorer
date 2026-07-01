export default function EmptyState({ hasRecords }) {
  return (
    <div className="empty-state">
      {hasRecords ? (
        <p>No records match your current search/filter. Try clearing filters.</p>
      ) : (
        <p>No data yet. Upload a CSV/JSON file or add a record manually to get started.</p>
      )}
    </div>
  );
}