export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="20" height="20" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#141210" />
        <path
          d="M8 12.5h7M17 12.5h7"
          stroke="#5aadff"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M8 19.5h5M14 19.5h10"
          stroke="#3478F6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[17px] font-semibold tracking-tight text-white">
        Razryv
      </span>
    </span>
  )
}
