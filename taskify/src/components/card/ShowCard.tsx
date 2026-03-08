import styled from '@emotion/styled';
import ShowCardContent from './ShowCardContent.tsx';
import editIcon from '../../assets/icons/edit.svg';
import closeIcon from '../../assets/icons/closed.svg';
import type { CardDataType } from '../../types/cardDataType';
import { type RefObject, useState } from 'react';
import Modal from '../modal/Modal.tsx';
import useCardDrag from '../../hooks/useCardDrag.ts';

interface PropsState {
    sourceCardRef: RefObject<CardDataType | null>;
    targetCardRef: RefObject<CardDataType | null>;
    cardData: CardDataType;
    onChangeCard: (idx: number) => void;
    onEdit: () => void;
    onRemove: () => void;
    idx: number;
}

const CardWrapper = styled.div<{ $isDragging: boolean }>(
    ({ theme, $isDragging }) => ({
        width: '290px',
        height: '66px',
        padding: '15px',
        marginBottom: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: theme.radius.medium,
        backgroundColor: theme.semantic['surface-default'],
        boxShadow: theme.shadow.normal,
        opacity: $isDragging ? 0.16 : 1,
    }),
);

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

const REMOVE_MODAL_MESSAGE = '선택한 카드를 삭제할까요?';

export default function ShowCard({
    sourceCardRef,
    targetCardRef,
    onChangeCard,
    cardData,
    onEdit,
    onRemove,
    idx,
}: PropsState) {
    const [isShowModal, setIsShowModal] = useState(false);

    const { isDragging, handleDragStart, handleDragEnter, handleDragEnd } =
        useCardDrag({
            sourceCardRef,
            targetCardRef,
            cardData,
            idx,
            onChangeCard,
        });

    const openRemoveModal = () => {
        setIsShowModal(true);
    };

    const closeRemoveModal = () => {
        setIsShowModal(false);
    };

    return (
        <>
            <CardWrapper
                draggable={true}
                $isDragging={isDragging}
                onDragStart={handleDragStart}
                onDragEnter={handleDragEnter}
                onDragEnd={handleDragEnd}
            >
                <ShowCardContent {...cardData} />
                <ButtonWrapper>
                    <Button
                        aria-label='카드 수정'
                        type='button'
                        onClick={onEdit}
                    >
                        <img src={editIcon} alt='수정' />
                    </Button>
                    <Button onClick={openRemoveModal}>
                        <img src={closeIcon} alt='' />
                    </Button>
                </ButtonWrapper>
            </CardWrapper>
            {isShowModal && (
                <Modal
                    message={REMOVE_MODAL_MESSAGE}
                    onRemove={onRemove}
                    onCancel={closeRemoveModal}
                />
            )}
        </>
    );
}
