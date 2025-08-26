import React, { useState } from "react";
import { useTranslation } from "next-i18next";

type ClassroomFormProps = {
  initialName?: string;
  onSubmit: (values: { name: string }) => Promise<void> | void;
};

const ClassroomForm: React.FC<ClassroomFormProps> = ({
  initialName = "",
  onSubmit,
}) => {
  const { t } = useTranslation("common");
  const [name, setName] = useState(initialName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(t("classroom.form.validate.nameRequired"));
      return;
    }
    setNameError(null);

    try {
      setSubmitting(true);
      await onSubmit({ name: trimmed });
      setName("");
    } catch {
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-md space-y-3">
      <div className="flex flex-col">
        <label htmlFor="classroomName" className="text-white">
          {t("classroom.form.label.name")}
        </label>
        <input
          id="classroomName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("classroom.form.placeholder.name")}
          className={`rounded-lg p-2 ${
            nameError ? "border border-red-500" : ""
          }`}
          aria-invalid={!!nameError}
          aria-describedby={nameError ? "classroomName-error" : undefined}
        />
        {nameError && (
          <p id="classroomName-error" className="text-red-600 text-sm mt-1">
            {nameError}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="px-4 py-2 rounded-lg text-white bg-gray-700 hover:bg-gray-600 disabled:opacity-50"
        disabled={submitting}
      >
        {t("classroom.form.button.submit")}
      </button>
    </form>
  );
};

export default ClassroomForm;
