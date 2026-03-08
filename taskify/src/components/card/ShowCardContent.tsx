import styled from '@emotion/styled';
import type { CardDataType } from '../../types/cardDataType';

const CardContentWrapper = styled.div`
    width: 252px;
    height: 60px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
`;

const Title = styled.h2(({ theme }) => ({
    ...theme.typography.displayBold14,
    color: theme.semantic['text-strong'],
}));

const Description = styled.p(({ theme }) => ({
    margin: 0,
    ...theme.typography.displayMedium14,
    color: theme.semantic['text-default'],
}));

const AuthorText = styled.p(({ theme }) => ({
    margin: 0,
    ...theme.typography.displayMedium12,
    color: theme.semantic['text-weak'],
}));

function ShowCardContent({ title, content, author }: CardDataType) {
    return (
        <CardContentWrapper>
            <Title>{title}</Title>
            <Description>{content}</Description>
            <AuthorText>{`author by ${author}`}</AuthorText>
        </CardContentWrapper>
    );
}

export default ShowCardContent;
