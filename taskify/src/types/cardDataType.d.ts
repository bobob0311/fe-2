export interface CardDataType {
    id: string;
    title: string;
    content: string;
    author: string;
    createdAt?: string;
}

export interface CardListDataType {
    subTitle: string;
    items: CardDataType[];
}