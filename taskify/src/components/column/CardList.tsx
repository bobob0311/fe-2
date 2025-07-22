import type { CardDataType } from '../../types/cardDataType';
import ShowCard from '../card/ShowCard.tsx';

interface PropsState {
    cardListData: CardDataType[];
}

export default function CardList(props: PropsState) {
    const { cardListData } = props;
    return (
        <>
            {cardListData.map((item: CardDataType) => (
                <ShowCard cardData={item} key={item.id} />
            ))}
        </>
    );
}
