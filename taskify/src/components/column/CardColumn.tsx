import styled from '@emotion/styled';

import plusIcon from '../../assets/icons/plus.svg';

import CardListHeader from './CardListHeader.tsx';
import CardList from './CardList.tsx';
import { AddCard } from '../card/ChangeCard.tsx';

import useFetchCardListData from '../../hooks/useFetchCardListData.ts';
import useAddCardState from '../../hooks/useAddCardState.ts';
import useCardColumnActions from '../../hooks/useCardColumnAction.ts';

const ColumnWrapper = styled.div`
    display: flex;
    gap: 20px;
    padding: 10px;
`;

const AddButton = styled.button(({ theme }) => ({
    width: '56px',
    height: '56px',
    borderRadius: theme.radius['round'],
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.semantic['surface-brand'],
    border: 'none',
    boxShadow: theme.shadow.up,
    cursor: 'pointer',
    position: 'fixed',
    bottom: '50px',
    right: '50px',
}));

const Img = styled.img`
    filter: invert(100%) contrast(1000%);
`;

export default function CardColumn() {
    const { cardListData, setCardListData } = useFetchCardListData();
    const { openedAddCardColumnIndex, openAddCard, closeAddCard } =
        useAddCardState();
    const {
        draggedCardIdRef,
        handleChangeCard,
        handleRemoveCard,
        handleAddCard,
        handleEditCard,
        handleChangeSubTitle,
    } = useCardColumnActions({
        cardListData,
        setCardListData,
    });

    if (cardListData == null) return <div>Loading...</div>;

    return (
        <ColumnWrapper>
            {cardListData.map((group, idx) => {
                const isAddCardOpen = openedAddCardColumnIndex === idx;

                return (
                    <div
                        key={group.subTitle}
                        onDragEnter={() => handleChangeCard(-1, group.subTitle)}
                    >
                        <CardListHeader
                            onAddClick={() => openAddCard(idx)}
                            subTitle={group.subTitle}
                            length={group.items.length}
                            onChangeSubTitle={(newSubTitle: string) =>
                                handleChangeSubTitle(idx, newSubTitle)
                            }
                        />
                        {isAddCardOpen && (
                            <AddCard
                                onAddCard={(newCard) => {
                                    handleAddCard(group.subTitle, newCard);
                                    closeAddCard();
                                }}
                                onCancel={closeAddCard}
                            />
                        )}
                        <CardList
                            draggedCardIdRef={draggedCardIdRef}
                            cardListData={group.items}
                            onChangeCard={(idx: number) =>
                                handleChangeCard(idx, group.subTitle)
                            }
                            onRemoveCard={(cardId: string) =>
                                handleRemoveCard(group.subTitle, cardId)
                            }
                            onEditCard={(updatedCard) =>
                                handleEditCard(group.subTitle, updatedCard)
                            }
                        />
                    </div>
                );
            })}
            <AddButton type='button' aria-label='칼럼 추가'>
                <Img src={plusIcon} />
            </AddButton>
        </ColumnWrapper>
    );
}
