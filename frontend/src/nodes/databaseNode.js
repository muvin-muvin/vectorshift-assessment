import { useState } from "react";
import { BaseNode, Position } from "./baseNode";

export const DatabaseNode = ({ id, data }) => {
  const [values, setValues] = useState({
    table: data?.table || "users",
    operation: data?.operation || "Select",
  });

  return (
    <BaseNode
      title="Database"
      values={values}
      onChange={(field, value) =>
        setValues((current) => ({ ...current, [field]: value }))
      }
      fields={[
        { name: "table", label: "Table", type: "text" },
        {
          name: "operation",
          label: "Operation",
          type: "select",
          options: ["Select", "Insert", "Update", "Delete"],
        },
      ]}
      handles={[
        { type: "target", position: Position.Left, id: `${id}-query` },
        { type: "source", position: Position.Right, id: `${id}-result` },
      ]}
    />
  );
};