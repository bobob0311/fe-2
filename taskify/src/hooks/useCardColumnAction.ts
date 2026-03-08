import { useRef } from 'react';
import type { CardDataType, CardListDataType } from '../types/cardDataType';
import {
    addCard,
    editCard,
    removeCard,
    moveCard,
    findCardPositionById,
} from '../components/column/CardColumn.service';

interface UseCardColumnActionsParams {
    cardListData: CardListDataType[] | null;
    setCardListData: (data: CardListDataType[] | null) => void;
}

export default function useCardColumnActions({
    cardListData,
    setCardListData,
}: UseCardColumnActionsParams) {
    const draggedCardIdRef = useRef<string | null>(null);

    const handleChangeCard = (targetIdx: number, targetSubTitle: string) => {
        if (!cardListData || !draggedCardIdRef.current) return;

        const { sourceIdx, sourceSubTitle } = findCardPositionById(
            draggedCardIdRef.current,
            cardListData,
        );

        if (sourceIdx === -1) return;

        if (targetIdx === sourceIdx && sourceSubTitle === targetSubTitle)
            return;

        const nextCardListData = moveCard(
            targetIdx,
            targetSubTitle,
            sourceIdx,
            sourceSubTitle,
            cardListData,
        );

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

        const trimmedSubTitle = newSubTitle.trim();
        if (!trimmedSubTitle) return;

        const nextCardListData = cardListData.map((column, idx) =>
            idx === columnIdx
                ? { ...column, subTitle: trimmedSubTitle }
                : column,
        );

        setCardListData(nextCardListData);
    };

    return {
        draggedCardIdRef,
        handleChangeCard,
        handleRemoveCard,
        handleAddCard,
        handleEditCard,
        handleChangeSubTitle,
    };
}
