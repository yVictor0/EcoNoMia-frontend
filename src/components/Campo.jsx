export default function Campo({ label, name, ...props }) {
  return (
    <label className="campo">
      <span>{label}</span>
      <input name={name} {...props} />
    </label>
  );
}
