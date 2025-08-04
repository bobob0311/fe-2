import styled from '@emotion/styled';

const H1 = styled.h1(({ theme }) => ({
    color: theme.semantic['text-strong'],
    fontWeight: '700',
    fontSize: '24px',
}));

export default function Title() {
    return <H1>TASKIFY "S3 deployment SUCCESS from JS to parkjongseong.store"</H1>;
}
