import {createPortal} from "react-dom";
import styled from '@emotion/styled';

const ModalBackground = styled.div`
    background-color: gray;
    opacity: 0.5;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
`;

const ModalContent = styled.div(({theme}) => ({
    width: '400px',
    height: '131px',
    boxSizing: 'border-box',
    display: 'flex',
    padding: '35px 0 20px 0',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.semantic['surface-default'],
    borderRadius: theme.radius['medium'],
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
}));

const ButtonWrapper = styled.div(({theme}) => ({
    ...theme.typography.displayBold14,
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
    '& button': {
        width: '172px',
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
        backgroundColor: theme.semantic['surface-negative'],
        color: theme.semantic['text-white-default'],
    },
}));

const Button = styled.button`
    display: flex;
    justify-content: center;
    align-items: center;
    background: none;
    border: none;
    width: 24px;
    height: 32px;
    margin: 4px;

    &:hover {
        cursor: pointer;
    }
`;

const H2 = styled.h2(({theme}) => ({
    ...theme.typography.displayMedium16,
    color: theme.semantic['text-default'],
}));

interface PropsState {
    message: string;
    onRemove: () => void;
    onCancel: () => void;
}

// props로 메시지, 삭제 버튼 클릭 핸들러, 취소 버튼 클릭 핸들러를 받음
export default function Modal(props: PropsState) {
    const {message, onRemove, onCancel} = props;

    const modalRoot = document.getElementById('modal-root');
    return (
        createPortal(
            <>
                <ModalBackground onClick={onCancel}/>
                <ModalContent>
                    <H2>{message}</H2>
                    <ButtonWrapper>
                        <Button onClick={onCancel}>취소</Button>
                        <Button onClick={onRemove}>삭제</Button>
                    </ButtonWrapper>
                </ModalContent>
            </>,
            modalRoot || document.body,
        )
    )
}