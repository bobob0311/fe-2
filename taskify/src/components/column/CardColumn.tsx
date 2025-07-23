import CardListHeader from './CardListHeader.tsx';
import CardList from './CardList.tsx';
import styled from '@emotion/styled';
import {useFetchCardListData} from "../../hooks/useFetchCardListData.ts";
import {useState} from "react";
import {AddCard} from "../card/ChangeCard.tsx";


const ColumnWrapper = styled.div`
    display: flex;
    gap: 20px;
    padding: 10px;
`;

export default function CardColumn() {
    const {cardListData, setCardListData} = useFetchCardListData();

    const [isAddCardColumnIndex, setIsAddCardColumnIndex] = useState<number | null>(null);

    if(cardListData == null) return <div>Loading...</div>;

    const addCard = (columnIndex: number) => {
        setIsAddCardColumnIndex(columnIndex);
    }

    const handleRemoveCard = (columnSubTitle: string, cardId: string) => {
        setCardListData((prevData) => {
            if(!prevData) return null;
            return prevData.map((group) => {
                if (group.subTitle === columnSubTitle) {
                    return {
                        ...group,
                        items: group.items.filter(item => item.id !== cardId)
                    };
                }
                return group;
            });
        });
    }

    return (
        <ColumnWrapper>
            {cardListData.map((group,idx) => (
                <div key={group.subTitle}>
                    <CardListHeader
                        onAddClick={() => addCard(idx)}
                        subTitle={group.subTitle}
                        length={group.items.length}
                    />
                    {Boolean(isAddCardColumnIndex == idx) && <AddCard/>}
                    <CardList cardListData={group.items} onRemove={(cardId:string) => handleRemoveCard(group.subTitle, cardId)}/>
                </div>
            ))}
        </ColumnWrapper>

    );
}
