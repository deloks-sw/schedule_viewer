import React from "react";

interface Props {
  onFileLoaded: (file: File) => void;
}

export default function FileUploader({ onFileLoaded }: Props) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="file"
        accept=".xlsx"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileLoaded(file);
        }}
      />
    </div>
  );
}
