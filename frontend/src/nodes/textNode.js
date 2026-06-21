import { useMemo, useState } from "react";
import { Handle, Position } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  const variables = useMemo(() => {
    const matches = [...currText.matchAll(/{{\s*([A-Za-z_$][\w$]*)\s*}}/g)];
    return [...new Set(matches.map((match) => match[1]))];
  }, [currText]);

  const lineCount = Math.max(3, currText.split("\n").length);
  const width = Math.min(420, Math.max(220, currText.length * 7 + 90));
  const height = Math.max(120, lineCount * 28 + 75);

  return (
    <div
      style={{
        width,
        minHeight: height,
        padding: 12,
        border: "1px solid #2563eb",
        borderRadius: 10,
        background: "white",
        boxShadow: "0 3px 10px rgba(0,0,0,0.12)",
        position: "relative",
      }}
    >
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: `${35 + index * 20}%` }}
        />
      ))}

      <div style={{ fontWeight: 700, color: "#1e3a8a", marginBottom: 8 }}>
        Text
      </div>

      <label style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12 }}>
        Text
        <textarea
          value={currText}
          onChange={(event) => setCurrText(event.target.value)}
          rows={lineCount}
          style={{
            width: "100%",
            minHeight: 58,
            resize: "vertical",
            boxSizing: "border-box",
            padding: 8,
            border: "1px solid #cbd5e1",
            borderRadius: 5,
          }}
        />
      </label>

      {variables.length > 0 && (
        <div style={{ marginTop: 8, fontSize: 11, color: "#475569" }}>
          Variables: {variables.join(", ")}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
};