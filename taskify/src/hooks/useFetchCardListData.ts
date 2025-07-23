// useFetchUsers.js
import { useState, useEffect } from 'react';
import {getCardDatas} from "../services/cardDataAPIs.ts";
import type { CardListDataType } from '../types/cardDataType.ts';

export function useFetchCardListData() {
    const [cardListData, setCardListData] = useState<CardListDataType[] | null>(
        null,
    );


    const getData = async () => {
        try {
            const data = await getCardDatas();
            if (data) setCardListData(data);
        } catch (error) {
            console.error('Error fetching card data:', error);
        }
    };

    useEffect(() => {
        getData()
    }, []);

    return { cardListData, setCardListData };
}