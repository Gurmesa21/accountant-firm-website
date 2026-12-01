"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Info } from "lucide-react";
import { siteData } from "@/lib/site";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "";
  const { contact } = siteData;

  const serviceField = contact.formFields.find((f) => f.name === "service");
  const validInitialService =
    serviceField?.options?.includes(initialService) ? initialService : serviceField?.options?.[0] ?? "";

  const [formValues, setFormValues] = useState<Record<string, string>>({
    fullName: "",
    organisation: "",
    email: "",
    phone: "",
    service: validInitialService,
    message: "",
  });

  useEffect(() => {
    if (initialService && serviceField?.options?.includes(initialService)) {
      setFormValues((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService, serviceField]);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string | null>(null);

  function handleChange(name: string, value: string) {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Unable to submit the sample enquiry.");
        return;
      }

      setReferenceId(data.referenceId ?? null);
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error while submitting the sample enquiry. Please try again.");
    }
  }

  function handleReset() {
    setFormValues({
      fullName: "",
      organisation: "",
      email: "",
      phone: "",
      service: validInitialService,
      message: "",
    });
    setReferenceId(null);
    setErrorMessage("");
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div className="mt-6 p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3">
        <div className="flex items-center gap-2 font-bold text-lg">
          <CheckCircle2 className="h-5 w-5 text-[#0F5247]" />
          <span>{contact.successMessage}</span>
        </div>
        {referenceId && (
          <p className="text-sm text-emerald-900">
            Demo Reference ID: <span className="font-mono font-semibold">{referenceId}</span>
          </p>
        )}
        <p className="text-xs text-emerald-800">{contact.formNote}</p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-2 px-4 py-2 rounded-lg bg-[#0B132B] text-white text-xs font-semibold hover:bg-[#0F5247] transition"
        >
          Submit another sample enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contact.formFields.map((field) => {
          const isFullWidth = field.type === "textarea";
          const inputClass =
            "w-full border border-slate-300 rounded-lg px-4 py-3 text-sm bg-white text-[#0B132B] focus:outline-none focus:ring-2 focus:ring-[#0F5247]/30 focus:border-[#0F5247]";

          return (
            <div key={field.name} className={isFullWidth ? "sm:col-span-2" : ""}>
              <label htmlFor={`field-${field.name}`} className="block text-xs font-semibold text-slate-700 mb-1.5">
                {field.label}
                {field.required ? <span className="text-rose-600 ml-0.5">*</span> : null}
              </label>

              {field.type === "select" ? (
                <select
                  id={`field-${field.name}`}
                  name={field.name}
                  required={field.required}
                  value={formValues[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={inputClass}
                >
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  id={`field-${field.name}`}
                  name={field.name}
                  rows={4}
                  required={field.required}
                  value={formValues[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder="Share brief context about your organisation, reporting period, or support needed..."
                  className={inputClass}
                />
              ) : (
                <input
                  id={`field-${field.name}`}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  value={formValues[field.name] ?? ""}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={inputClass}
                />
              )}
            </div>
          );
        })}
      </div>

      {status === "error" && errorMessage && (
        <div role="alert" className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full py-3.5 rounded-lg bg-[#0B132B] text-white font-semibold hover:bg-[#0F5247] disabled:opacity-60 transition"
      >
        {status === "submitting" ? "Submitting sample enquiry..." : contact.submitLabel}
      </button>

      <div className="flex items-start gap-2 text-xs text-slate-500 pt-1">
        <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
        <span>{contact.formNote}</span>
      </div>
    </form>
  );
}
