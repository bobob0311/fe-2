import styled from '@emotion/styled';
import plusIcon from '../../assets/icons/plus.svg';
import closeIcon from '../../assets/icons/closed.svg';

interface PropsState {
    subTitle: string;
    length: number;
    onAddClick: () => void;
}

const Header = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 290px;
    height: 32px;
    padding-left: 15px;
    padding-right: 15px;
`;

const Div = styled.div`
    display: flex;
    align-items: center;
`;

const SubTitle = styled.h2(({ theme }) => ({
    ...theme.typography.displayBold16,
    color: theme.semantic['text-bold'],
}));

const Counter = styled.span(({ theme }) => ({
    borderRadius: theme.radius['small'],
    border: `1px solid ${theme.semantic['border-default']}`,
    backgroundColor: theme.semantic['surface-default'],
    width: '24px',
    height: '24px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '5px',
}));

const Button = styled.button`
    all: unset;
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    &:hover {
        cursor: pointer;
    }
`;

export default function CardListHeader(props: PropsState) {
    const { subTitle, length, onAddClick } = props;

    const handleAddItem = () => {
        onAddClick();
    }

    return (
        <Header>
            <Div>
                <SubTitle>{subTitle}</SubTitle>
                <Counter>{length}</Counter>
            </Div>
            <Div>
                <Button>
                    <img src={plusIcon} onClick={handleAddItem} alt='add Item button' />
                </Button>
                <Button>
                    <img src={closeIcon} alt='delete Column button' />
                </Button>
            </Div>
        </Header>
    );
}
