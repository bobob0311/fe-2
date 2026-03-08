import { useState } from 'react';

export default function useAddCardState() {
    const [openedAddCardColumnIndex, setOpenedAddCardColumnIndex] = useState<
        number | null
    >(null);

    const openAddCard = (columnIndex: number) => {
        setOpenedAddCardColumnIndex(columnIndex);
    };

    const closeAddCard = () => {
        setOpenedAddCardColumnIndex(null);
    };

    return {
        openedAddCardColumnIndex,
        openAddCard,
        closeAddCard,
    };
}
