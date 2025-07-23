import { useEffect, useState } from 'react';
import './App.css';
import type { CardListDataType } from './types/cardDataType';
import { getCardDatas } from './services/cardDataAPIs.ts';
import { AddCard, EditCard } from './components/card/ChangeCard.tsx';
import CardColumn from './components/column/CardColumn.tsx';
import TaskifyHeader from './components/header/TaskifyHeader.tsx';

function App() {
    const [cardListData, setCardListData] = useState<CardListDataType[] | null>(
        null,
    );

    useEffect(() => {
        const getData = async () => {
            try {
                const data = await getCardDatas();
                if (data) setCardListData(data);
            } catch (error) {
                console.error('Error fetching card data:', error);
            }
        };
        getData();
    }, []);

    return (
        <>
            <TaskifyHeader />
            <main>
                {cardListData && <CardColumn cardListData={cardListData} />}
                <EditCard title='제목' content='내용'></EditCard>
                <AddCard />
            </main>
        </>
    );
}

export default App;
