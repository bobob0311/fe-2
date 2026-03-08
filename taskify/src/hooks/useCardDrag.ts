import { useState, type RefObject } from 'react';
import type { CardDataType } from '../types/cardDataType';

interface UseCardDragParams {
    sourceCardRef: RefObject<CardDataType | null>;
    targetCardRef: RefObject<CardDataType | null>;
    cardData: CardDataType;
    idx: number;
    onChangeCard: (idx: number) => void;
}

export default function useCardDrag({
    sourceCardRef,
    targetCardRef,
    cardData,
    idx,
    onChangeCard,
}: UseCardDragParams) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragStart = () => {
        sourceCardRef.current = { ...cardData };
        setIsDragging(true);
    };

    const handleDragEnter = () => {
        targetCardRef.current = { ...cardData };
        onChangeCard(idx);
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        sourceCardRef.current = null;
    };

    return {
        isDragging,
        handleDragStart,
        handleDragEnter,
        handleDragEnd,
    };
}
