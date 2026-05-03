export function NodeField({ label, children }) {
  return (
    <label className="flow-node__field">
      <span className="flow-node__field-label">{label}</span>
      <div className="flow-node__field-control">{children}</div>
    </label>
  );
}
