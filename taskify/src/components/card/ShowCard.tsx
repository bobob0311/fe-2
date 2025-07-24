import styled from '@emotion/styled';
import ShowCardContent from './ShowCardContent.tsx';
import editIcon from '../../assets/icons/edit.svg';
import closeIcon from '../../assets/icons/closed.svg';
import type { CardDataType } from '../../types/cardDataType';
import {type RefObject, useState} from "react";

interface PropsState {
    draggingCardRef : RefObject<CardDataType | null>;
    draggedCardRef: RefObject<CardDataType | null>;
    cardData: CardDataType;
    onChangeCard: (idx:number) => void;
    onEdit: () => void;
    onRemove: () => void;
    idx: number;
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

    '&.dragging': {
        opacity: 0.16,
    }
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
    const { draggingCardRef,draggedCardRef,onChangeCard, cardData,onEdit, onRemove,idx } = props;
    const [isDragging, setIsDragging] = useState(false);


    return (
        <CardWrapper
            draggable={true}
            onDragStart={() => {
                draggingCardRef.current = {...cardData} ;
                setIsDragging(true);
            }}

            onDragEnter={()=> {
                draggedCardRef.current = {...cardData};
                onChangeCard(idx);
            }}

            onDragEnd={() => {
                setIsDragging(false);
            }}
            className={isDragging ? 'dragging' : ''}
        >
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
