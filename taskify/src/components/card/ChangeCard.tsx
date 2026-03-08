import styled from '@emotion/styled';
import { useRef } from 'react';
import type { CardDataType, CardInputProps } from '../../types/cardDataType';

interface ChangeCardProps {
    cardInfo?: CardInputProps;
    isEdit: boolean;
    submitHandler: (newCard: CardDataType) => void;
    onCancelBtnClick: () => void;
}

interface EditCardProps {
    cardInfo: CardInputProps;
    onEditCard: (updatedCard: CardDataType) => void;
    onCancelBtnClick: () => void;
}

interface AddCardProps {
    onAddCard: (newCard: CardDataType) => void;
    onCancelCard: () => void;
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

const InputTitle = styled.input(
    ({ theme }) => `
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
`,
);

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

function ChangeCard({
    cardInfo,
    isEdit,
    submitHandler,
    onCancelBtnClick,
}: ChangeCardProps) {
    const titleRef = useRef<HTMLInputElement | null>(null);
    const contentRef = useRef<HTMLInputElement | null>(null);

    const submitNewCard = () => {
        const newCard = {
            id: cardInfo?.id || crypto.randomUUID(),
            title: titleRef.current?.value.trim() ?? '',
            content: contentRef.current?.value || '',
            author: 'web',
        };
        submitHandler(newCard);
    };

    // 수정 중인건지 추가중인건지
    return (
        <CardWrapper>
            <InputTitle
                placeholder='제목을 입력하세요'
                type='text'
                defaultValue={cardInfo?.title}
                ref={titleRef}
            />
            <InputContent
                placeholder='내용을 입력하세요'
                type='text'
                defaultValue={cardInfo?.content}
                ref={contentRef}
            />
            <ButtonWrapper>
                <button onClick={onCancelBtnClick}>취소</button>
                <button onClick={submitNewCard}>
                    {isEdit ? '저장' : '등록'}
                </button>
            </ButtonWrapper>
        </CardWrapper>
    );
}

export function EditCard({
    cardInfo,
    onEditCard,
    onCancelBtnClick,
}: EditCardProps) {
    return (
        <ChangeCard
            cardInfo={cardInfo}
            isEdit={true}
            submitHandler={onEditCard}
            onCancelBtnClick={() => onCancelBtnClick()}
        />
    );
}

export function AddCard({ onAddCard, onCancelCard }: AddCardProps) {
    return (
        <ChangeCard
            isEdit={false}
            submitHandler={onAddCard}
            onCancelBtnClick={() => onCancelCard()}
        />
    );
}
