import type { CardDataType, CardListDataType } from '../../types/cardDataType';

interface CardPosition {
    sourceIdx: number;
    sourceSubTitle: string;
}

const createCardWithCreatedAt = (card: CardDataType): CardDataType => ({
    ...card,
    createdAt: new Date().toISOString(),
});

const updateColumnBySubTitle = (
    prevData: CardListDataType[],
    columnSubTitle: string,
    updater: (group: CardListDataType) => CardListDataType,
) => {
    const columnIndex = prevData.findIndex(
        (group) => group.subTitle === columnSubTitle,
    );

    if (columnIndex === -1) return prevData;

    const nextData = [...prevData];
    nextData[columnIndex] = updater(prevData[columnIndex]);

    return nextData;
};
const addCard = (
    columnSubTitle: string,
    newCardInfo: CardDataType,
    prevData: CardListDataType[] | null,
) => {
    if (!prevData) return null;

    const newCard = createCardWithCreatedAt(newCardInfo);

    return updateColumnBySubTitle(prevData, columnSubTitle, (group) => ({
        ...group,
        items: [...group.items, newCard],
    }));
};

const editCard = (
    columnSubTitle: string,
    updatedCard: CardDataType,
    prevData: CardListDataType[] | null,
) => {
    if (!prevData) return null;

    return updateColumnBySubTitle(prevData, columnSubTitle, (group) => ({
        ...group,
        items: group.items.map((item) =>
            item.id === updatedCard.id ? { ...item, ...updatedCard } : item,
        ),
    }));
};

const removeCard = (
    columnSubTitle: string,
    cardId: string,
    prevData: CardListDataType[] | null,
) => {
    if (!prevData) return null;

    return updateColumnBySubTitle(prevData, columnSubTitle, (group) => ({
        ...group,
        items: group.items.filter((item) => item.id !== cardId),
    }));
};

const findCardPositionById = (
    cardId: string | null,
    cardListData: CardListDataType[],
): CardPosition => {
    for (const group of cardListData) {
        const sourceIdx = group.items.findIndex((item) => item.id === cardId);

        if (sourceIdx !== -1) {
            return {
                sourceIdx,
                sourceSubTitle: group.subTitle,
            };
        }
    }

    return {
        sourceIdx: -1,
        sourceSubTitle: '',
    };
};

const moveCard = (
    targetIdx: number,
    targetSubTitle: string,
    sourceIdx: number,
    sourceSubTitle: string,
    cardListData: CardListDataType[],
) => {
    const nextCardListData = cardListData.map((group) => ({
        ...group,
        items: [...group.items],
    }));

    if (targetSubTitle === sourceSubTitle) {
        const targetGroup = nextCardListData.find(
            (group) => group.subTitle === targetSubTitle,
        );
        if (!targetGroup) return cardListData;

        const [movedCard] = targetGroup.items.splice(sourceIdx, 1);
        if (!movedCard) return nextCardListData;

        targetGroup.items.splice(targetIdx, 0, movedCard);

        return nextCardListData;
    } else {
        const sourceGroup = nextCardListData.find(
            (group) => group.subTitle === sourceSubTitle,
        );

        const targetGroup = nextCardListData.find(
            (group) => group.subTitle === targetSubTitle,
        );

        if (!sourceGroup || !targetGroup) return nextCardListData;

        const [movedCard] = sourceGroup.items.splice(sourceIdx, 1);
        if (!movedCard) return nextCardListData;

        const insertIdx =
            targetIdx === -1 ? targetGroup.items.length : targetIdx;

        targetGroup.items.splice(insertIdx, 0, movedCard);

        return nextCardListData;
    }
};

export { addCard, editCard, removeCard, moveCard, findCardPositionById };
