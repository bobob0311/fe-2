import type {CardDataType, CardListDataType} from "../../types/cardDataType";
import type {RefObject} from "react";

const addCard = (columnSubTitle:string, newCardInfo:CardDataType, prevData:CardListDataType[]|null)=>{
    const newCard = {
        ...newCardInfo,
        createdAt: new Date().toISOString()
    }

    const prevDataCopy = JSON.parse(JSON.stringify(prevData));

    if(!prevDataCopy) return null;

    return prevDataCopy.map((group:CardListDataType) => {
        if (group.subTitle === columnSubTitle) {
            return {
                ...group,
                items: [...group.items, newCard]
            };
        }
        return group;
    });
}

const editCard= (columnSubTitle: string, updatedCard:CardDataType, prevData:CardListDataType[]|null) => {
    const prevDataCopy = JSON.parse(JSON.stringify(prevData));

    if(!prevDataCopy) return null;

    return prevDataCopy.map((group:CardListDataType) => {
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
}

const removeCard = (columnSubTitle: string, cardId: string, prevData:CardListDataType[]|null) => {
    const prevDataCopy = JSON.parse(JSON.stringify(prevData));

    if(!prevDataCopy) return null;

    return prevDataCopy.map((group:CardListDataType) => {
        if (group.subTitle === columnSubTitle) {
            return {
                ...group,
                items: group.items.filter(item => item.id !== cardId)
            };
        }
        return group;
    });
}



const getSourceCardIdx=(draggingCardRef:RefObject<CardDataType|null>, cardListData:CardListDataType[])=>{
    if (!draggingCardRef?.current) {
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

const changeCard = (targetIdx:number, targetSubTitle:string,sourceIdx:number, sourceSubTitle:string, cardListData:CardListDataType[])=>{

    const newCardListData:CardListDataType[] = JSON.parse(JSON.stringify(cardListData));

    if( sourceSubTitle === targetSubTitle && sourceIdx === targetIdx || !newCardListData) return newCardListData;

    if( sourceSubTitle === targetSubTitle) {
        const group = newCardListData.find(group => group.subTitle === targetSubTitle);

        if(!group) return null;

        if (sourceIdx <= targetIdx) {
            // 아래로 드래그하는 경우
            group.items.splice(targetIdx+1, 0, group.items[sourceIdx]);
            group.items.splice(sourceIdx, 1);
        }else{
            // 위로 드래그하는 경우
            if(targetIdx===0) targetIdx=1;
            group.items.splice(targetIdx-1, 0, group.items[sourceIdx]);
            group.items.splice(sourceIdx+1, 1);
        }

    }
    return newCardListData;
}

const cardHandler = {
    addCard,
    editCard,
    removeCard,
    changeCard
}

export {cardHandler, getSourceCardIdx};
