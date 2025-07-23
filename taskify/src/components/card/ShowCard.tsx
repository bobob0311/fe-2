// edit버튼, 삭제버튼, ShowCardContent를 불러옴

// id, title, content, author를 props로 받아서 ShowCardContent에 전달함
import styled from '@emotion/styled';
import ShowCardContent from './ShowCardContent.tsx';
import editIcon from '../../assets/icons/edit.svg';
import closeIcon from '../../assets/icons/closed.svg';
import type { CardDataType } from '../../types/cardDataType';

interface PropsState {
    cardData: CardDataType;
    onEdit: () => void;
    onRemove: () => void;
}

const CardWrapper = styled.div(({ theme }) => ({
    width: '290px',
    height: '66px',
    padding: '15px',
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: theme.radius['medium'],
    backgroundColor: theme.semantic['surface-default'],
    boxShadow: theme.shadow.normal,
}));

const ButtonWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`;

const Button = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    background: none;
    border: none;
    width: 24px;
    height: 24px;
    margin: 4px;

    &:hover {
        cursor: pointer;
    }
`;

export default function ShowCard(props: PropsState) {
    const { cardData,onEdit, onRemove } = props;

    return (
        <CardWrapper>
            <ShowCardContent {...cardData} />
            <ButtonWrapper>
                <Button onClick={onEdit}>
                    <img src={editIcon} alt='' />
                </Button>
                <Button onClick={onRemove}>
                    <img src={closeIcon} alt='' />
                </Button>
            </ButtonWrapper>
        </CardWrapper>
    );
}
