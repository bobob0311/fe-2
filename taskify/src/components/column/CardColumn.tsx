import CardListHeader from './CardListHeader.tsx';
import CardList from './CardList.tsx';
import styled from '@emotion/styled';
import {useFetchCardListData} from "../../hooks/useFetchCardListData.ts";
import {useState} from "react";
import {AddCard} from "../card/ChangeCard.tsx";


interface AddCardProps {
    id:string;
    title:string;
    content:string;
    author: string;
}

const ColumnWrapper = styled.div`
    display: flex;
    gap: 20px;
    padding: 10px;
`;

export default function CardColumn() {
    const {cardListData, setCardListData} = useFetchCardListData();

    const [isAddCardColumnIndex, setIsAddCardColumnIndex] = useState<number | null>(null);

    if(cardListData == null) return <div>Loading...</div>;

    const addAddCard = (columnIndex: number) => {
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

    const handleAddCard = (columnSubTitle: string, newCard: { id: string; title: string; content: string; author: string }) => {
        const newCardWithOtherFields = {
            ...newCard,
            createdAt: new Date().toISOString(),
            order: 1,
        }

        setCardListData((prevData) => {
            if (!prevData) return null;
            return prevData.map((group) => {
                if (group.subTitle === columnSubTitle) {
                    return {
                        ...group,
                        items: [...group.items, newCardWithOtherFields]
                    };
                }
                return group;
            });
        });
        setIsAddCardColumnIndex(null);
    }

    const handleEditCard = (columnSubTitle: string, updatedCard:AddCardProps) => {
        setCardListData((prevData) => {
            if (!prevData) return null;
            return prevData.map((group) => {
                if (group.subTitle === columnSubTitle) {
                    return {
                        ...group,
                        items: group.items.map(item =>
                            item.id === updatedCard.id ? { ...item, ...updatedCard } : item
                        )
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
                        onAddClick={() => addAddCard(idx)}
                        subTitle={group.subTitle}
                        length={group.items.length}
                    />
                    {Boolean(isAddCardColumnIndex == idx) &&
                        <AddCard
                            onAdd={(newCard)=> handleAddCard(group.subTitle, newCard)}
                            onCardCancel={() => setIsAddCardColumnIndex(null)}
                        />
                    }
                    <CardList
                        cardListData={group.items}
                        onRemove={(cardId:string) => handleRemoveCard(group.subTitle, cardId)}
                        onEditCard={(updatedCard) => handleEditCard(group.subTitle, updatedCard)}
                    />
                </div>
            ))}
        </ColumnWrapper>

    );
}
