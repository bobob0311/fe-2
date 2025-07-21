// edit버튼, 삭제버튼, ShowCardContent를 불러옴

// id, title, content, author를 props로 받아서 ShowCardContent에 전달함

import ShowCardContent from './ShowCardContent.tsx';

interface PropsState {
    cardData: CardDataType;
}

import type { CardDataType } from '../../types/cardDataType';

export default function ShowCard(props: PropsState) {
    const { cardData } = props;

    return (
        <div>
            <ShowCardContent {...cardData} />
            <div>
                <button>Edit</button>
                <button>Delete</button>
            </div>
        </div>
    );
}
