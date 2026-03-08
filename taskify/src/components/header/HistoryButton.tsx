import historyIcon from '../../assets/icons/history.svg';
import styled from '@emotion/styled';

const Button = styled.button(({ theme }) => ({
    width: '32px',
    height: '32px',
    backgroundColor: theme.semantic['surface-default'],
    border: `1px solid ${theme.semantic['border-default']}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius['small'],
    cursor: 'pointer',

    '&:hover': {
        backgroundColor: theme.semantic['surface-alt'],
    },
}));

export function HistoryButton() {
    return (
        <Button aria-label='history'>
            <img src={historyIcon} alt='기록 버튼' />
        </Button>
    );
}
