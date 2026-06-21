import { useState } from "react";
import { BaseNode, Position } from "./baseNode";

export const ConditionalNode = ({ id, data }) => {
  const [values, setValues] = useState({
    condition: data?.condition || "value === true",
  });

  return (
    <BaseNode
      title="Conditional"
      values={values}
      onChange={(field, value) =>
        setValues((current) => ({ ...current, [field]: value }))
      }
      fields={[
        { name: "condition", label: "If", type: "text" },
      ]}
      handles={[
        { type: "target", position: Position.Left, id: `${id}-input` },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-true`,
          style: { top: "35%" },
        },
        {
          type: "source",
          position: Position.Right,
          id: `${id}-false`,
          style: { top: "70%" },
        },
      ]}
    />
  );
};