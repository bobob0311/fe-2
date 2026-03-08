import { HistoryButton } from './HistoryButton.tsx';
import styled from '@emotion/styled';
import Title from './Title.tsx';

const Header = styled.header`
    height: 64px;
    width: 100%;
    box-sizing: border-box;
    padding: 0 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export default function TaskifyHeader() {
    return (
        <Header>
            <Title msg='TASKIFY' />
            <HistoryButton />
        </Header>
    );
}
