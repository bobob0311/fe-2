import CardListHeader from './CardListHeader.tsx';
import CardList from './CardList.tsx';
import styled from '@emotion/styled';
import {useFetchCardListData} from "../../hooks/useFetchCardListData.ts";
import {useRef, useState} from "react";
import {AddCard} from "../card/ChangeCard.tsx";
import type {CardDataType} from "../../types/cardDataType";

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
    const draggingCardRef = useRef<CardDataType | null>(null);
    const targetCardRef = useRef<CardDataType | null>(null);

    const handleCardChange = (targetIdx,targetSubTitle) => {
        const {sourceIdx, sourceSubTitle} = getSourceCardIdx(draggingCardRef,cardListData);

        const newCardListData = JSON.parse(JSON.stringify(cardListData));

        if( sourceSubTitle === targetSubTitle && sourceIdx === targetIdx) return;

        console.log("sourceSubTitle", sourceSubTitle);
        console.log("sourceIdx", sourceIdx);
        console.log("targetSubTitle", targetSubTitle);
        console.log("targetIdx", targetIdx);

        // **** 카드가 드래그되면 idx가 바뀌지 않는 문제가 발생함 **** //

        if( sourceSubTitle === targetSubTitle) {
            const group = newCardListData.find(group => group.subTitle === targetSubTitle);

            if (sourceIdx <= targetIdx) {
                // 아래로 드래그하는 경우

                group.items.splice(targetIdx+1, 0, group.items[sourceIdx]);
                group.items.splice(sourceIdx, 1);
                targetCardRef.current = null;
                setCardListData(newCardListData);
            }else{
                // 위로 드래그하는 경우
                if(targetIdx===0)targetIdx=1;

                group.items.splice(targetIdx-1, 0, group.items[sourceIdx]);
                group.items.splice(sourceIdx+1, 1);

                targetCardRef.current = null;
                setCardListData(newCardListData);
            }

        }
    }

    const getSourceCardIdx=(draggingCardRef, cardListData)=>{
        if (!draggingCardRef.current) {
            return { sourceIdx: -1, sourceSubTitle: '' };
        }

        const dragId = draggingCardRef.current.id;

        for (const group of cardListData) {
            for (let idx = 0; idx < group.items.length; idx++) {
                const item = group.items[idx];
                if (item.id === dragId) {
                    return { sourceIdx: idx, sourceSubTitle: group.subTitle };
                }
            }
        }

        return { sourceIdx: -1, sourceSubTitle: '' };
    }
    getSourceCardIdx(draggingCardRef, cardListData);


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
                        draggingCardRef={draggingCardRef}
                        draggedCardRef={targetCardRef}
                        handleCardChange={(idx) => handleCardChange(idx,group.subTitle)}
                        cardListData={group.items}
                        onRemove={(cardId:string) => handleRemoveCard(group.subTitle, cardId)}
                        onEditCard={(updatedCard) => handleEditCard(group.subTitle, updatedCard)}
                    />
                </div>
            ))}
        </ColumnWrapper>

    );
}
