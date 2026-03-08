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

export default function CardListHeader({
    subTitle,
    length,
    onAddClick,
    onChangeSubTitle,
}: PropsState) {
    const [isEditing, setIsEditing] = useState(false);

    const submitSubTitle = (value: string) => {
        const newSubTitle = value.trim();

        onChangeSubTitle(newSubTitle);
        setIsEditing(false);
    };

    const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key == 'Enter') submitSubTitle(e.currentTarget.value);

        if (e.key == 'Escape') setIsEditing(false);
    };

    return (
        <Header>
            <Div>
                {isEditing ? (
                    <SubTitleInput
                        defaultValue={subTitle}
                        autoFocus
                        onKeyUp={handleKeyPress}
                        onBlur={(e) => submitSubTitle(e.currentTarget.value)}
                    />
                ) : (
                    <>
                        <SubTitle onDoubleClick={() => setIsEditing(true)}>
                            {subTitle}
                        </SubTitle>
                        <Counter>{length}</Counter>
                    </>
                )}
            </Div>
            <Div>
                <Button aria-label='카드 추가' onClick={onAddClick}>
                    <img src={plusIcon} alt='add Item button' />
                </Button>
                <Button>
                    <img src={closeIcon} alt='delete Column button' />
                </Button>
            </Div>
        </Header>
    );
}
