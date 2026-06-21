import { useState } from "react";
import { BaseNode, Position } from "./baseNode";

export const APINode = ({ id, data }) => {
  const [values, setValues] = useState({
    method: data?.method || "GET",
    url: data?.url || "https://api.example.com",
  });

  return (
    <BaseNode
      title="API Request"
      values={values}
      onChange={(field, value) =>
        setValues((current) => ({ ...current, [field]: value }))
      }
      fields={[
        {
          name: "method",
          label: "Method",
          type: "select",
          options: ["GET", "POST", "PUT", "DELETE"],
        },
        { name: "url", label: "URL", type: "text" },
      ]}
      handles={[
        { type: "target", position: Position.Left, id: `${id}-input` },
        { type: "source", position: Position.Right, id: `${id}-response` },
      ]}
    />
  );
};