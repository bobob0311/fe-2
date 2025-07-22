import type { CardListDataType } from '../../types/cardDataType';
import CardListHeader from './CardListHeader.tsx';
import CardList from './CardList.tsx';
import styled from '@emotion/styled';

interface PropsState {
    cardListData: CardListDataType[];
}

const ColumnWrapper = styled.div`
    display: flex;
    gap: 20px;
    padding: 10px;
`;

export default function CardColumn({ cardListData }: PropsState) {
    return (
        <ColumnWrapper>
            {cardListData.map((group) => (
                <div key={group.subTitle}>
                    <CardListHeader
                        subTitle={group.subTitle}
                        length={group.items.length}
                    />
                    <CardList cardListData={group.items} />
                </div>
            ))}
        </ColumnWrapper>
    );
}
