import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  const nodes = [
    ["customInput", "Input"],
    ["llm", "LLM"],
    ["customOutput", "Output"],
    ["text", "Text"],
    ["api", "API Request"],
    ["database", "Database"],
    ["transform", "Transform"],
    ["filter", "Filter"],
    ["conditional", "Conditional"],
  ];

  return (
    <div
      style={{
        padding: "14px 18px",
        background: "#eff6ff",
        borderBottom: "1px solid #bfdbfe",
      }}
    >
      <div style={{ fontWeight: 700, color: "#1e3a8a", marginBottom: 10 }}>
        Pipeline Nodes
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {nodes.map(([type, label]) => (
          <DraggableNode key={type} type={type} label={label} />
        ))}
      </div>
    </div>
  );
};