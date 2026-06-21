import { useState } from "react";
import { BaseNode, Position } from "./baseNode";

export const FilterNode = ({ id, data }) => {
  const [values, setValues] = useState({
    condition: data?.condition || "value !== null",
  });

  return (
    <BaseNode
      title="Filter"
      values={values}
      onChange={(field, value) =>
        setValues((current) => ({ ...current, [field]: value }))
      }
      fields={[
        { name: "condition", label: "Condition", type: "text" },
      ]}
      handles={[
        { type: "target", position: Position.Left, id: `${id}-input` },
        { type: "source", position: Position.Right, id: `${id}-passed` },
      ]}
    />
  );
};