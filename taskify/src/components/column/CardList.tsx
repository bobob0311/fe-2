import type { CardDataType } from '../../types/cardDataType';
import ShowCard from '../card/ShowCard.tsx';
import {type RefObject, useState} from "react";
import {EditCard} from "../card/ChangeCard.tsx";

interface PropsState {
    draggingCardRef : RefObject<CardDataType | null>;
    draggedCardRef: RefObject<CardDataType | null>;
    handleCardChange: () => void;
    cardListData: CardDataType[];
    onRemove: (cardId: string) => void;
    onEditCard: (updatedCard:AddCardProps) => void;
}

interface AddCardProps {
    id:string;
    title:string;
    content:string;
    author: string;
}


export default function CardList(props: PropsState) {
    const { draggingCardRef,draggedCardRef,handleCardChange, cardListData , onRemove, onEditCard } = props;
    const [editCardId, setEditCardId] = useState<string | null>(null);

    return (
        <>
            {cardListData.map((item: CardDataType, idx:number) => (
                editCardId == item.id
                    ? <EditCard
                        title={item.title}
                        id={item.id}
                        content={item.content}
                        onEditCard={(updatedCard) => {
                            onEditCard(updatedCard);
                            setEditCardId(null);
                        }}
                        onCancelBtnClick={()=> setEditCardId(null)}
                    />
                    :<ShowCard
                        idx={idx}
                        draggingCardRef={draggingCardRef}
                        draggedCardRef={draggedCardRef}
                        handleCardChange={handleCardChange}
                        cardData={item}
                        key={item.id}
                        onEdit={() => setEditCardId(item.id)}
                        onRemove={() => onRemove(item.id)}
                    />
            ))}
        </>
    );
}
