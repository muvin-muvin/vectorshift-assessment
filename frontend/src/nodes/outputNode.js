import { useState } from "react";
import { BaseNode, Position } from "./baseNode";

export const OutputNode = ({ id, data }) => {
  const [values, setValues] = useState({
    name: data?.outputName || id.replace("customOutput-", "output_"),
    type: data?.outputType || "Text",
  });

  const onChange = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  return (
    <BaseNode
      title="Output"
      values={values}
      onChange={onChange}
      fields={[
        { name: "name", label: "Name", type: "text" },
        { name: "type", label: "Type", type: "select", options: ["Text", "Image"] },
      ]}
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-value`,
        },
      ]}
    />
  );
};