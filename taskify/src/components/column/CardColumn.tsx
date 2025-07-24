import CardListHeader from './CardListHeader.tsx';
import CardList from './CardList.tsx';
import styled from '@emotion/styled';
import {useFetchCardListData} from "../../hooks/useFetchCardListData.ts";
import {useRef, useState} from "react";
import {AddCard} from "../card/ChangeCard.tsx";
import type {CardDataType} from "../../types/cardDataType";
import {cardHandler, getSourceCardIdx} from "./utils.ts";


const ColumnWrapper = styled.div`
    display: flex;
    gap: 20px;
    padding: 10px;
`;


export default function CardColumn() {
    const {cardListData, setCardListData} = useFetchCardListData();

    const [isAddCardColumnIndex, setIsAddCardColumnIndex] = useState<number | null>(null);
    const sourceCardRef = useRef<CardDataType | null>(null);
    const targetCardRef = useRef<CardDataType | null>(null);

    const handleChangeCard = (targetIdx: number, targetSubTitle: string) => {
        if (!sourceCardRef || !cardListData) return;

        const {sourceIdx, sourceSubTitle} = getSourceCardIdx(sourceCardRef, cardListData);

        const newCardListData = cardHandler.changeCard(targetIdx, targetSubTitle, sourceIdx, sourceSubTitle, cardListData);
        targetCardRef.current = null;
        setCardListData(newCardListData);
    }

    const handleRemoveCard = (columnSubTitle: string, cardId: string) => {
        const removedCard = cardHandler.removeCard(columnSubTitle, cardId, cardListData);
        setCardListData(removedCard);
    }

    const handleAddCard = (columnSubTitle: string, newCard: CardDataType) => {
        const addedCardListData = cardHandler.addCard(columnSubTitle, newCard, cardListData);
        setCardListData(addedCardListData);
        setIsAddCardColumnIndex(null);
    }

    const handleEditCard = (columnSubTitle: string, updatedCard: CardDataType) => {
        const editedCardListData = cardHandler.editCard(columnSubTitle, updatedCard, cardListData);
        setCardListData(editedCardListData);
    }

    const addAddCard = (columnIndex: number) => {
        setIsAddCardColumnIndex(columnIndex);
    }

    if (cardListData == null) return <div>Loading...</div>;

    return (
        <ColumnWrapper>
            {cardListData.map((group, idx) => (
                <div key={group.subTitle}>
                    <CardListHeader
                        onAddClick={() => addAddCard(idx)}
                        subTitle={group.subTitle}
                        length={group.items.length}
                    />
                    {Boolean(isAddCardColumnIndex === idx) &&
                        <AddCard
                            onAddCard={(newCard) => handleAddCard(group.subTitle, newCard)}
                            onCancelCard={() => setIsAddCardColumnIndex(null)}
                        />
                    }
                    <CardList
                        sourceCardRef={sourceCardRef}
                        targetCardRef={targetCardRef}
                        cardListData={group.items}
                        onChangeCard={(idx: number) => handleChangeCard(idx, group.subTitle)}
                        onRemoveCard={(cardId: string) => handleRemoveCard(group.subTitle, cardId)}
                        onEditCard={(updatedCard) => handleEditCard(group.subTitle, updatedCard)}
                    />
                </div>
            ))}
        </ColumnWrapper>

    );
}


