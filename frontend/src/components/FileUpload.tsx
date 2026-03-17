import React from 'react';

interface FileUploadProps {
  selectedFile: File | null;
  onChange: (file: File | null) => void;
}

function FileUpload({ selectedFile, onChange }: FileUploadProps) {
  return (
    <div className="form-field">
      <label htmlFor="candidate-cv">CV</label>
      <input
        id="candidate-cv"
        name="cv"
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(event) => {
          const file = event.target.files?.[0] ?? null;
          onChange(file);
        }}
      />
      <p className="field-hint">Allowed formats: PDF or DOCX.</p>
      {selectedFile ? (
        <p className="field-hint">Selected file: {selectedFile.name}</p>
      ) : null}
    </div>
  );
}

export default FileUpload;
