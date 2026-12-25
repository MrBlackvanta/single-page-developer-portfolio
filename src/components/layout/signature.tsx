import { LINKEDIN_URL } from "@/data";

export default function Signature() {
  return (
    <p className="absolute inset-x-0 bottom-0.5 text-center text-error">
      Coded by{" "}
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2"
      >
        Abdelrhman Abdelaal
      </a>
      .
    </p>
  );
}
