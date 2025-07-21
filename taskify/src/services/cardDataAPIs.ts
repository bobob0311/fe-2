import type { CardListDataType } from '../types/cardDataType';

export async function getCardDatas() {
    const response = await fetch('/data.json');
    if (!response.ok) {
        throw new Error(response.statusText);
    }
    const data: CardListDataType[] = await response.json();
    console.log(data);
    return data;
}
