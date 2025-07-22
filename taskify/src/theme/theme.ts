export const theme = {
    colors: {
        grayscale: {
            50: 'var(--grayscale-50)',
            100: 'var(--grayscale-100)',
            200: 'var(--grayscale-200)',
            300: 'var(--grayscale-300)',
            400: 'var(--grayscale-400)',
            500: 'var(--grayscale-500)',
            600: 'var(--grayscale-600)',
            700: 'var(--grayscale-700)',
            800: 'var(--grayscale-800)',
            900: 'var(--grayscale-900)',
        },
        accent: {
            blue: 'var(--accent-blue)',
            red: 'var(--accent-red)',
        },
    },
    semantic: {
        'text-strong': 'var(--grayscale-900)',
        'text-bold': 'var(--grayscale-700)',
        'text-default': 'var(--grayscale-600)',
        'text-weak': 'var(--grayscale-500)',
        'text-white-default': 'var(--grayscale-50)',
        'text-white-weak': 'var(--grayscale-100)',
        'text-brand': 'var(--accent-blue)',
        'text-negative': 'var(--accent-red)',
        'surface-default': 'var(--grayscale-50)',
        'surface-alt': 'var(--grayscale-100)',
        'surface-brand': 'var(--accent-blue)',
        'surface-negative': 'var(--accent-red)',
        'border-default': 'var(--grayscale-200)',
        'border-bold': 'var(--grayscale-400)',
    },
    spacing: {
        50: 4,
        100: 8,
        200: 16,
        300: 24,
        400: 32,
        500: 40,
        600: 48,
        700: 56,
        800: 64,
        900: 72,
        999: 999,
    },
    radius: {
        small: '8px',
        medium: '16px',
        round: '999px',
    },
    shadow: {
        normal: '0px 0px 4px rgba(110, 128, 145, 0.16)',
        up: '0px 4px 8px rgba(110, 128, 145, 0.32)',
        floating:
            '0px 0px 4px rgba(110, 128, 145, 0.08),' +
            '0px 16px 16px rgba(110, 128, 145, 0.24)',
    },
    typography: {
        displayBold24: {
            fontWeight: 'var(--font-weight-bold)',
            fontSize: 'var(--font-size-xl)',
            lineHeight: 'var(--line-height-auto)',
        },
        displayBold16: {
            fontWeight: 'var(--font-weight-bold)',
            fontSize: 'var(--font-size-l)',
            lineHeight: 'var(--line-height-auto)',
        },
        displayBold14: {
            fontWeight: 'var(--font-weight-bold)',
            fontSize: 'var(--font-size-m)',
            lineHeight: 'var(--line-height-auto)',
        },
        displayBold12: {
            fontWeight: 'var(--font-weight-bold)',
            fontSize: 'var(--font-size-s)',
            lineHeight: 'var(--line-height-auto)',
        },
        displayBold9: {
            fontWeight: 'var(--font-weight-bold)',
            fontSize: 'var(--font-size-xs)',
            lineHeight: 'var(--line-height-auto)',
        },

        displayMedium16: {
            fontWeight: 'var(--font-weight-medium)',
            fontSize: 'var(--font-size-l)',
            lineHeight: 'var(--line-height-auto)',
        },
        displayMedium14: {
            fontWeight: 'var(--font-weight-medium)',
            fontSize: 'var(--font-size-m)',
            lineHeight: 'var(--line-height-auto)',
        },
        displayMedium12: {
            fontWeight: 'var(--font-weight-medium)',
            fontSize: 'var(--font-size-s)',
            lineHeight: 'var(--line-height-auto)',
        },

        selectedBold16: {
            fontWeight: 'var(--font-weight-bold)',
            fontSize: 'var(--font-size-l)',
            lineHeight: 'var(--line-height-auto)',
        },
        selectedBold14: {
            fontWeight: 'var(--font-weight-bold)',
            fontSize: 'var(--font-size-m)',
            lineHeight: 'var(--line-height-auto)',
        },

        availableMedium16: {
            fontWeight: 'var(--font-weight-medium)',
            fontSize: 'var(--font-size-l)',
            lineHeight: 'var(--line-height-auto)',
        },
        availableMedium14: {
            fontWeight: 'var(--font-weight-medium)',
            fontSize: 'var(--font-size-m)',
            lineHeight: 'var(--line-height-auto)',
        },
    },
} as const; // ✨ 모든 값을 literal type으로 고정
export type Theme = typeof theme;
