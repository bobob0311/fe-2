import CardListHeader from './CardListHeader.tsx';
import CardList from './CardList.tsx';
import styled from '@emotion/styled';
import { useFetchCardListData } from '../../hooks/useFetchCardListData.ts';
import { useRef, useState } from 'react';
import { AddCard } from '../card/ChangeCard.tsx';
import type { CardDataType } from '../../types/cardDataType';
import plusIcon from '../../assets/icons/plus.svg';
import {
    addCard,
    editCard,
    removeCard,
    moveCard,
    findCardPositionById,
} from './CardColumn.service.ts';

const ColumnWrapper = styled.div`
    display: flex;
    gap: 20px;
    padding: 10px;
`;

const AddButton = styled.button(({ theme }) => ({
    width: '56px',
    height: '56px',
    borderRadius: theme.radius['round'],
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.semantic['surface-brand'],
    border: 'none',
    boxShadow: theme.shadow.up,
    cursor: 'pointer',
    position: 'fixed',
    bottom: '50px',
    right: '50px',
}));

const Img = styled.img`
    filter: invert(100%) contrast(1000%);
`;

export default function CardColumn() {
    const { cardListData, setCardListData } = useFetchCardListData();

    const [openedAddCardColumnIndex, setOpenedAddCardColumnIndex] = useState<
        number | null
    >(null);

    const sourceCardRef = useRef<CardDataType | null>(null);
    const targetCardRef = useRef<CardDataType | null>(null);

    const openAddCard = (columnIndex: number) => {
        setOpenedAddCardColumnIndex(columnIndex);
    };

    const closeAddCard = () => {
        setOpenedAddCardColumnIndex(null);
    };

    const handleChangeCard = (targetIdx: number, targetSubTitle: string) => {
        if (!sourceCardRef.current || !cardListData) return;

        const { sourceIdx, sourceSubTitle } = findCardPositionById(
            sourceCardRef.current.id,
            cardListData,
        );

        const nextCardListData = moveCard(
            targetIdx,
            targetSubTitle,
            sourceIdx,
            sourceSubTitle,
            cardListData,
        );
        targetCardRef.current = null;
        setCardListData(nextCardListData);
    };

    const handleRemoveCard = (columnSubTitle: string, cardId: string) => {
        const nextCardListData = removeCard(
            columnSubTitle,
            cardId,
            cardListData,
        );
        setCardListData(nextCardListData);
    };

    const handleAddCard = (columnSubTitle: string, newCard: CardDataType) => {
        const nextCardListData = addCard(columnSubTitle, newCard, cardListData);
        setCardListData(nextCardListData);
        closeAddCard();
    };

    const handleEditCard = (
        columnSubTitle: string,
        updatedCard: CardDataType,
    ) => {
        const nextCardListData = editCard(
            columnSubTitle,
            updatedCard,
            cardListData,
        );
        setCardListData(nextCardListData);
    };

    const handleChangeSubTitle = (columnIdx: number, newSubTitle: string) => {
        if (!cardListData) return;

        const nextCardListData = cardListData.map((column, idx) =>
            idx === columnIdx ? { ...column, subTitle: newSubTitle } : column,
        );
        setCardListData(nextCardListData);
    };

    if (cardListData == null) return <div>Loading...</div>;

    return (
        <ColumnWrapper>
            {cardListData.map((group, idx) => {
                const isAddCardOpen = openedAddCardColumnIndex === idx;

                return (
                    <div key={group.subTitle}>
                        <CardListHeader
                            onAddClick={() => openAddCard(idx)}
                            subTitle={group.subTitle}
                            length={group.items.length}
                            onChangeSubTitle={(newSubTitle: string) =>
                                handleChangeSubTitle(idx, newSubTitle)
                            }
                        />
                        {isAddCardOpen && (
                            <AddCard
                                onAddCard={(newCard) =>
                                    handleAddCard(group.subTitle, newCard)
                                }
                                onCancel={closeAddCard}
                            />
                        )}
                        <CardList
                            sourceCardRef={sourceCardRef}
                            targetCardRef={targetCardRef}
                            cardListData={group.items}
                            onChangeCard={(idx: number) =>
                                handleChangeCard(idx, group.subTitle)
                            }
                            onRemoveCard={(cardId: string) =>
                                handleRemoveCard(group.subTitle, cardId)
                            }
                            onEditCard={(updatedCard) =>
                                handleEditCard(group.subTitle, updatedCard)
                            }
                        />
                    </div>
                );
            })}
            <AddButton type='button' aria-label='칼럼 추가'>
                <Img src={plusIcon} />
            </AddButton>
        </ColumnWrapper>
    );
}
