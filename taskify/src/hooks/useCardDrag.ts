import { useState, type RefObject } from 'react';
import type { CardDataType } from '../types/cardDataType';

interface UseCardDragParams {
    draggedCardIdRef: RefObject<string | null>;
    cardData: CardDataType;
    idx: number;
    onChangeCard: (idx: number) => void;
}

export default function useCardDrag({
    draggedCardIdRef,
    cardData,
    idx,
    onChangeCard,
}: UseCardDragParams) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragStart = () => {
        draggedCardIdRef.current = cardData.id;
        setIsDragging(true);
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.stopPropagation();
        onChangeCard(idx);
    };

    const handleDragEnd = () => {
        setIsDragging(false);
        draggedCardIdRef.current = null;
    };

    return {
        isDragging,
        handleDragStart,
        handleDragEnter,
        handleDragEnd,
    };
}
