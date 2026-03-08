import styled from '@emotion/styled';
import plusIcon from '../../assets/icons/plus.svg';
import closeIcon from '../../assets/icons/closed.svg';
import { useState, type KeyboardEvent } from 'react';

interface PropsState {
    subTitle: string;
    length: number;
    onAddClick: () => void;
    onChangeSubTitle: (newSubTitle: string) => void;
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

const SubTitleInput = styled.input(({ theme }) => ({
    ...theme.typography.displayBold16,
    color: theme.semantic['text-bold'],
    width: '100%',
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
    const { subTitle, length, onAddClick, onChangeSubTitle } = props;

    const [isDoubleClicked, setIsDoubleClicked] = useState(false);

    const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key !== 'Enter') return;

        const newSubTitle = e.currentTarget.value.trim();
        onChangeSubTitle(newSubTitle);

        setIsDoubleClicked(false);
    };

    return (
        <Header>
            <Div>
                {isDoubleClicked ? (
                    <SubTitleInput
                        defaultValue={subTitle}
                        onKeyUp={handleKeyPress}
                    />
                ) : (
                    <>
                        <SubTitle
                            onDoubleClick={() => setIsDoubleClicked(true)}
                        >
                            {subTitle}
                        </SubTitle>
                        <Counter>{length}</Counter>
                    </>
                )}
            </Div>
            <Div>
                <Button>
                    <img
                        src={plusIcon}
                        onClick={onAddClick}
                        alt='add Item button'
                    />
                </Button>
                <Button>
                    <img src={closeIcon} alt='delete Column button' />
                </Button>
            </Div>
        </Header>
    );
}
