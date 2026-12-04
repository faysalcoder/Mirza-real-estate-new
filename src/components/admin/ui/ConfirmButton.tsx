"use client";

/** A submit button that asks first ("Delete this listing? This cannot be undone."). */
export function ConfirmButton({ message, children, className, name, value }: { message: string; children: React.ReactNode; className?: string; name?: string; value?: string }) {
  return (
    <button
      type="submit"
      name={name}
      value={value}
      onClick={(e) => {
        if (!window.confirm(message)) e.preventDefault();
      }}
      className={className ?? "border border-red-700 px-4 py-2 font-semibold text-red-700"}
    >
      {children}
    </button>
  );
}
