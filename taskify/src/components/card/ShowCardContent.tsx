import type { CardDataType } from '../../types/cardDataType';

export default function ShowCardContent(props: CardDataType) {
    const { title, content, author } = props;
    return (
        <>
            <h2>{title}</h2>
            <p>{content}</p>
            <p>author by {author}</p>
        </>
    );
}
