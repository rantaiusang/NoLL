
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M16 3 27 9.5v13L16 29 5 22.5v-13z"
          stroke="#5b96ff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        <circle
          cx="16"
          cy="16"
          r="4"
          fill="#64d8e8"
        />

        <circle
          cx="27"
          cy="9.5"
          r="2.2"
          fill="#edeef0"
        />
      </svg>

      <span className="text-lg font-semibold tracking-tight">
        NoL
      </span>
    </span>
  );
}
