import styled from '@emotion/styled';
import { useRef } from 'react';

interface ChangeCardProps {
    id?: string;
    title?: string;
    content?: string;
    isEdit: boolean;
    summitHandler: (newCard:AddCardProps) => void;
    onCancelBtnClick: () => void;
}

interface EditCardProps {
    id?: string;
    title?: string;
    content?: string;
    author?: string;
    onEditCard: (updatedCard: AddCardProps) => void;
    onCancelBtnClick: () => void;
}

interface AddCardProps {
    id:string;
    title:string;
    content:string;
    author: string;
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
    marginBottom: '10px',
}));

const InputTitle = styled.input(({ theme }) => `
  ${theme.typography.displayBold14};
  color: ${theme.semantic['text-strong']};
  width: 85%;
  margin-top: 10px;
  border: none;

  &::placeholder {
    line-height: ${theme.typography.displayBold14.lineHeight};
    font-size: ${theme.typography.displayBold14.fontSize};
    font-weight: ${theme.typography.displayBold14.fontWeight};
    color: ${theme.semantic['text-strong']};
  }
`);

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
    const { title, content, isEdit, summitHandler,onCancelBtnClick } = props;
    const titleRef = useRef<HTMLInputElement | null>(null);
    const contentRef = useRef<HTMLInputElement | null>(null);

    const submitNewCard =()=>{
        const newCard={
            id: props.id || crypto.randomUUID(),
            title: titleRef.current?.value || '',
            content: contentRef.current?.value || '',
            author: 'web',
        }
        summitHandler(newCard);
    }

    // 수정 중인건지 추가중인건지
    return (
        <CardWrapper>
            <InputTitle placeholder="제목을 입력하세요" type='text' defaultValue={title} ref={titleRef} />
            <InputContent placeholder="내용을 입력하세요" type='text' defaultValue={content} ref={contentRef} />
            <ButtonWrapper>
                <button onClick={onCancelBtnClick}>취소</button>
                <button onClick={submitNewCard}>
                    {isEdit ? '저장' : '등록'}
                </button>
            </ButtonWrapper>
        </CardWrapper>
    );
}

export function EditCard(props: EditCardProps) {
    const { id, title, content, onEditCard, onCancelBtnClick } = props;

    const summitHandler = (updatedCard:AddCardProps) => {
        // 데이터를 수정하는 로직을 여기에 작성
        onEditCard(updatedCard);
    };

    return (
        <ChangeCard
            id={id}
            title={title}
            content={content}
            isEdit={true}
            summitHandler={(updatedCard)=> summitHandler(updatedCard)}
            onCancelBtnClick={()=>onCancelBtnClick()}
        />
    );
}

export function AddCard({onAdd,onCardCancel}: { onAdd: (newCard:AddCardProps) => void , onCardCancel: () => void}) {
    const summitHandler = (newCard:AddCardProps) => {
        // 새로운 카드를 추가하는 로직을 여기에 작성
        onAdd(newCard);
    };

    return <ChangeCard
        isEdit={false}
        summitHandler={(newCard:AddCardProps)=>summitHandler(newCard)}
        onCancelBtnClick={() => onCardCancel()}
    />;
}
