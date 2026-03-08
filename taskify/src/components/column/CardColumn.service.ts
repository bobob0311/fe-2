import type { CardDataType, CardListDataType } from '../../types/cardDataType';

const createCardWithCreatedAt = (card: CardDataType): CardDataType => ({
    ...card,
    createdAt: new Date().toISOString(),
});

const addCard = (
    columnSubTitle: string,
    newCardInfo: CardDataType,
    prevData: CardListDataType[] | null,
) => {
    if (!prevData) return null;

    const newCard = createCardWithCreatedAt(newCardInfo);

    return prevData.map((group) =>
        group.subTitle === columnSubTitle
            ? {
                  ...group,
                  items: [...group.items, newCard],
              }
            : group,
    );
};

export { addCard };
