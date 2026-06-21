import { useState } from "react";
import { BaseNode, Position } from "./baseNode";

export const InputNode = ({ id, data }) => {
  const [values, setValues] = useState({
    name: data?.inputName || id.replace("customInput-", "input_"),
    type: data?.inputType || "Text",
  });

  const onChange = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  return (
    <BaseNode
      title="Input"
      values={values}
      onChange={onChange}
      fields={[
        { name: "name", label: "Name", type: "text" },
        { name: "type", label: "Type", type: "select", options: ["Text", "File"] },
      ]}
      handles={[
        {
          type: "source",
          position: Position.Right,
          id: `${id}-value`,
        },
      ]}
    />
  );
};