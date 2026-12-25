import { ErrorIcon } from "@/components/icons";
import { useState } from "react";

type ContactFieldProps = {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
};

export default function ContactField({
  id,
  label,
  error,
  children,
}: ContactFieldProps) {
  const [lastError, setLastError] = useState(error);

  if (error && error !== lastError) setLastError(error);

  return (
    <div className="relative after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-mint focus-within:after:scale-x-100 has-aria-invalid:after:bg-coral motion-safe:after:transition-[scale] motion-safe:after:duration-500">
      {children}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-0 left-6 origin-top-left -translate-y-4.5 scale-75 text-field text-white/50 uppercase peer-focus/control:text-mint motion-safe:transition-[translate,scale,color] vacant:translate-y-0 vacant:scale-100"
      >
        {label}
      </label>
      {error && <ErrorIcon className="absolute top-0 right-0 text-coral" />}
      <p
        id={`${id}-error`}
        data-show={error ? "" : undefined}
        className="absolute top-full right-0 mt-1.5 v-note text-coral"
      >
        {error ?? lastError}
      </p>
    </div>
  );
}
