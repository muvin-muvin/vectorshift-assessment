import { useState } from "react";
import { BaseNode, Position } from "./baseNode";

export const TransformNode = ({ id, data }) => {
  const [values, setValues] = useState({
    operation: data?.operation || "Uppercase",
  });

  return (
    <BaseNode
      title="Transform"
      values={values}
      onChange={(field, value) =>
        setValues((current) => ({ ...current, [field]: value }))
      }
      fields={[
        {
          name: "operation",
          label: "Operation",
          type: "select",
          options: ["Uppercase", "Lowercase", "Trim", "JSON Parse"],
        },
      ]}
      handles={[
        { type: "target", position: Position.Left, id: `${id}-input` },
        { type: "source", position: Position.Right, id: `${id}-output` },
      ]}
    />
  );
};