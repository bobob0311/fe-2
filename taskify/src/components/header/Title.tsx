import styled from '@emotion/styled';

const H1 = styled.h1(({ theme }) => ({
    color: theme.semantic['text-strong'],
    fontWeight: 700,
    fontSize: '24px',
}));

export default function Title({ msg }: { msg: string }) {
    return <H1>{msg}</H1>;
}
