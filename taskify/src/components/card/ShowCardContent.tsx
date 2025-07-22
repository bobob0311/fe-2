import styled from '@emotion/styled';
import { theme } from '../../theme/theme'; // ← .ts 확장자 생략
import type { CardDataType } from '../../types/cardDataType';
import type { JSX } from 'react';

/** 글자 스타일 전용 props */
interface TypographyProps {
    fontWeight: string | number;
    fontSize: string;
    lineHeight: string;
}

const CardContentWrapper = styled.div`
    width: 252px;
    height: 60px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
`;

const H2 = styled.h2(({ theme }) => ({
    ...theme.typography.displayBold14,
    color: theme.semantic['text-default'],
}));

const Paragraph = styled.p<TypographyProps>`
    margin: 0; /* 기본 margin 제거 */
    font-size: ${({ fontSize }) => fontSize};
    font-weight: ${({ fontWeight }) => fontWeight};
    line-height: ${({ lineHeight }) => lineHeight};
    color: ${({ color }) => color};
`;

const { displayBold14, displayMedium14, displayMedium12 } = theme.typography;

function ShowCardContent({
    title,
    content,
    author,
}: CardDataType): JSX.Element {
    return (
        <CardContentWrapper>
            <H2 {...displayBold14}>{title}</H2>
            <Paragraph
                {...displayMedium14}
                color={theme.semantic['text-default']}
            >
                {content}
            </Paragraph>
            <Paragraph
                {...displayMedium12}
                color={theme.semantic['text-weak']}
            >{`author by ${author}`}</Paragraph>
        </CardContentWrapper>
    );
}

export default ShowCardContent;
