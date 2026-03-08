import type { CardDataType, CardListDataType } from '../../types/cardDataType';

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

export { addCard, editCard, removeCard };
