import type { CardDataType } from '../../types/cardDataType';
import ShowCard from '../card/ShowCard.tsx';
import { type RefObject, useState } from 'react';
import { EditCard } from '../card/ChangeCard.tsx';

interface PropsState {
    sourceCardRef: RefObject<CardDataType | null>;
    targetCardRef: RefObject<CardDataType | null>;
    onChangeCard: (idx: number) => void;
    cardListData: CardDataType[];
    onRemoveCard: (cardId: string) => void;
    onEditCard: (updatedCard: CardDataType) => void;
}

export default function CardList({
    sourceCardRef,
    targetCardRef,
    onChangeCard,
    cardListData,
    onRemoveCard,
    onEditCard,
}: PropsState) {
    const [editCardId, setEditCardId] = useState<string | null>(null);

    const startEditCard = (cardId: string) => setEditCardId(cardId);
    const cancelEditCard = () => setEditCardId(null);
    const submitEditCard = (updatedCard: CardDataType) => {
        onEditCard(updatedCard);
        setEditCardId(null);
    };

    return (
        <>
            {cardListData.map((item: CardDataType, idx: number) =>
                editCardId === item.id ? (
                    <EditCard
                        cardInfo={item}
                        key={item.id}
                        onEditCard={submitEditCard}
                        onCancel={cancelEditCard}
                    />
                ) : (
                    <ShowCard
                        idx={idx}
                        sourceCardRef={sourceCardRef}
                        targetCardRef={targetCardRef}
                        onChangeCard={onChangeCard}
                        cardData={item}
                        key={item.id}
                        onEdit={() => startEditCard(item.id)}
                        onRemove={() => onRemoveCard(item.id)}
                    />
                ),
            )}
        </>
    );
}
