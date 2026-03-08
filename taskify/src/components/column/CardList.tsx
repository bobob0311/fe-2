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

export default function CardList(props: PropsState) {
    const {
        sourceCardRef,
        targetCardRef,
        onChangeCard,
        cardListData,
        onRemoveCard,
        onEditCard,
    } = props;
    const [editCardId, setEditCardId] = useState<string | null>(null);

    return (
        <>
            {cardListData.map((item: CardDataType, idx: number) =>
                editCardId == item.id ? (
                    <EditCard
                        cardInfo={{
                            id: item.id,
                            title: item.title,
                            content: item.content,
                            author: item.author,
                        }}
                        key={item.id}
                        onEditCard={(updatedCard) => {
                            onEditCard(updatedCard);
                            setEditCardId(null);
                        }}
                        onCancel={() => setEditCardId(null)}
                    />
                ) : (
                    <ShowCard
                        idx={idx}
                        sourceCardRef={sourceCardRef}
                        targetCardRef={targetCardRef}
                        onChangeCard={onChangeCard}
                        cardData={item}
                        key={item.id}
                        onEdit={() => setEditCardId(item.id)}
                        onRemove={() => onRemoveCard(item.id)}
                    />
                ),
            )}
        </>
    );
}
