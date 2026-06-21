import { Handle, Position } from "reactflow";

const styles = {
  node: {
    width: 220,
    minHeight: 110,
    padding: 12,
    border: "1px solid #2563eb",
    borderRadius: 10,
    background: "white",
    boxShadow: "0 3px 10px rgba(0,0,0,0.12)",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontWeight: 700,
    color: "#1e3a8a",
    marginBottom: 10,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    marginBottom: 8,
    fontSize: 12,
  },
  input: {
    padding: 6,
    border: "1px solid #cbd5e1",
    borderRadius: 5,
  },
};

export const BaseNode = ({
  title,
  fields = [],
  handles = [],
  values = {},
  onChange,
  children,
}) => {
  return (
    <div style={styles.node}>
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}

      <div style={styles.title}>{title}</div>

      {fields.map((field) => (
        <label key={field.name} style={styles.field}>
          {field.label}
          {field.type === "select" ? (
            <select
              style={styles.input}
              value={values[field.name] ?? ""}
              onChange={(event) => onChange(field.name, event.target.value)}
            >
              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              style={styles.input}
              type={field.type || "text"}
              value={values[field.name] ?? ""}
              onChange={(event) => onChange(field.name, event.target.value)}
            />
          )}
        </label>
      ))}

      {children}
    </div>
  );
};

export { Position };