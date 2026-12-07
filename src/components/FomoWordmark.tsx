"use client";

interface FomoWordmarkProps {
  className?: string;
  showSdPins?: boolean;
}

/**
 * Custom vector wordmark for "fomo FILMS." built directly from the modular
 * pixel-grotesque lowercase "fomo" + tall condensed "FILMS" + red period dot
 * geometry of the FOMO Films logo.
 */
export function FomoWordmark({
  className = "w-full h-auto",
  showSdPins = false,
}: FomoWordmarkProps) {
  return (
    <svg
      viewBox={showSdPins ? "0 0 792 140" : "0 0 792 114"}
      fill="none"
      role="img"
      aria-label="fomo FILMS."
      className={className}
    >
      {showSdPins && (
        <g aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((pin) => (
            <rect
              key={pin}
              x={14 + pin * 24}
              y="0"
              width="16"
              height="18"
              rx="1.5"
              fill="#FF3B30"
            />
          ))}
        </g>
      )}

      <g transform={showSdPins ? "translate(0, 26)" : "translate(0, 4)"}>
        {/* Modular pixel-grotesque lowercase "fomo" */}
        {/* Letter f */}
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          d="M28 0 H68 V18 H38 V32 H62 V48 H38 V104 H18 V48 H4 V32 H18 V12 C18 5.4 22.4 0 28 0 Z"
        />

        {/* Letter o (1) */}
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          d="M84 32 H150 V104 H84 V32 Z M104 50 V86 H130 V50 H104 Z"
        />

        {/* Letter m */}
        <path
          fill="#FFFFFF"
          d="M170 32 H262 C268.6 32 274 37.4 274 44 V104 H254 V50 H232 V104 H212 V50 H190 V104 H170 V32 Z"
        />

        {/* Letter o (2) */}
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          d="M294 32 H360 V104 H294 V32 Z M314 50 V86 H340 V50 H314 Z"
        />

        {/* Tall bold condensed uppercase "FILMS" directly matching logo sub-mark */}
        <g transform="translate(-14, 0)">
          {/* F */}
          <path
            fill="#FFFFFF"
            d="M424 14 H482 V32 H446 V50 H476 V68 H446 V104 H424 V14 Z"
          />
          {/* I */}
          <path fill="#FFFFFF" d="M498 14 H520 V104 H498 V14 Z" />
          {/* L */}
          <path fill="#FFFFFF" d="M538 14 H560 V86 H594 V104 H538 V14 Z" />
          {/* M */}
          <path
            fill="#FFFFFF"
            d="M608 14 H632 L650 62 L668 14 H692 V104 H671 V46 L656 86 H644 L629 46 V104 H608 V14 Z"
          />
          {/* S */}
          <path
            fill="#FFFFFF"
            d="M710 34 C710 21 719 13 736 13 C751 13 760 20 762 34 H742 C741 29 738 27 734 27 C729 27 726 30 726 35 C726 42 734 45 745 50 C757 55 764 63 764 78 C764 95 753 105 735 105 C718 105 708 96 706 79 H727 C728 86 731 89 736 89 C742 89 745 85 745 79 C745 71 739 68 727 62 C715 56 710 48 710 34 Z"
          />

          {/* Signature Cinema Red Period Dot */}
          <circle cx="786" cy="95" r="10" fill="#FF3B30" />
        </g>
      </g>
    </svg>
  );
}
