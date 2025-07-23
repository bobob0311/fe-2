import type { CardDataType } from '../../types/cardDataType';
import ShowCard from '../card/ShowCard.tsx';
import {useState} from "react";
import {EditCard} from "../card/ChangeCard.tsx";

interface PropsState {
    cardListData: CardDataType[];
}

export default function CardList(props: PropsState) {
    const { cardListData } = props;
    const [editCardId, setEditCardId] = useState<string | null>(null);

    return (
        <>
            {cardListData.map((item: CardDataType) => (
                editCardId == item.id ? <EditCard title={item.title} id={item.id} content={item.content}/> :<ShowCard cardData={item} key={item.id} onEdit={() => setEditCardId(item.id)}/>
            ))}
        </>
    );
}
