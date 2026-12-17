'use client';

export default function AdCloseButton() {
  return (
    <button
      type="button"
      className="ad-anchor-close"
      aria-label="Close advertisement"
      onClick={(event) => {
        const anchor = event.currentTarget.closest('.ad-anchor');
        anchor?.classList.add('is-closed');
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  );
}