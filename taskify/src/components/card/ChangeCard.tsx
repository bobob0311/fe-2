import styled from '@emotion/styled';
import { useRef } from 'react';

interface ChangeCardProps {
    id?: string;
    title?: string;
    content?: string;
    isEdit: boolean;
    summitHandler: () => void;
}

interface EditCardProps {
    id?: string;
    title?: string;
    content?: string;
}

const CardWrapper = styled.div(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    width: '320px',
    height: '86px',
    paddingTop: '15px',
    paddingBottom: '15px',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.semantic['surface-default'],
    boxShadow: theme.shadow.normal,
    borderRadius: theme.radius['medium'],
}));

const InputTitle = styled.input(({ theme }) => ({
    ...theme.typography.displayBold14,
    color: theme.semantic['text-strong'],
    width: '85%',
    marginTop: '10px',
    border: 'none',
}));

const InputContent = styled.input(({ theme }) => ({
    ...theme.typography.displayMedium14,
    color: theme.semantic['text-default'],
    width: '85%',
    marginTop: '10px',
    border: 'none',
}));

const ButtonWrapper = styled.div(({ theme }) => ({
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
    '& button': {
        width: '140px',
        height: '32px',
        padding: '5px 10px',
        borderRadius: theme.radius['small'],
        border: 'none',
        cursor: 'pointer',
    },
    // 첫 번째 버튼
    '& button:first-of-type': {
        backgroundColor: theme.semantic['surface-alt'],
        color: theme.semantic['text-default'],
    },
    // 두 번째 버튼
    '& button:nth-of-type(2)': {
        backgroundColor: theme.semantic['surface-brand'],
        color: theme.semantic['text-white-default'],
    },
}));

function ChangeCard(props: ChangeCardProps) {
    const { title, content, isEdit, summitHandler } = props;
    const titleRef = useRef<HTMLInputElement | null>(null);
    const contentRef = useRef<HTMLInputElement | null>(null);
    // 수정 중인건지 추가중인건지
    return (
        <CardWrapper>
            <InputTitle type='text' defaultValue={title} ref={titleRef} />
            <InputContent type='text' defaultValue={content} ref={contentRef} />
            <ButtonWrapper>
                <button>취소</button>
                <button onClick={summitHandler}>
                    {isEdit ? '저장' : '등록'}
                </button>
            </ButtonWrapper>
        </CardWrapper>
    );
}

export function EditCard(props: EditCardProps) {
    const { id, title, content } = props;

    const summitHandler = () => {
        // 데이터를 수정하는 로직을 여기에 작성
    };

    return (
        <ChangeCard
            id={id}
            title={title}
            content={content}
            isEdit={true}
            summitHandler={summitHandler}
        />
    );
}

export function AddCard() {
    const summitHandler = () => {
        // 새로운 카드를 추가하는 로직을 여기에 작성
    };

    return <ChangeCard isEdit={false} summitHandler={summitHandler} />;
}
