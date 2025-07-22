// src/@types/emotion.d.ts
import '@emotion/react';
import type { Theme as AppTheme } from '../theme/theme.ts';

// 모듈 보강
declare module '@emotion/react' {
    // 기존 빈 Theme에 우리 타입을 합칩니다.
    export interface Theme extends AppTheme {}
}
