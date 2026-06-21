import { useState } from "react";
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error("Pipeline submission failed");
      }

      const result = await response.json();

      alert(
        `Pipeline submitted successfully!\n\n` +
          `Nodes: ${result.num_nodes}\n` +
          `Edges: ${result.num_edges}\n` +
          `Valid DAG: ${result.is_dag ? "Yes" : "No"}`
      );
    } catch (error) {
      alert(
        "Could not connect to the backend. Make sure the backend terminal is running."
      );
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isSubmitting}
        style={{
          background: "#1d4ed8",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "10px 22px",
          fontSize: "16px",
          cursor: isSubmitting ? "not-allowed" : "pointer",
        }}
      >
        {isSubmitting ? "Submitting..." : "Submit Pipeline"}
      </button>
    </div>
  );
};