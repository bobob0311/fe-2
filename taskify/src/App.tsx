import './App.css';
import CardColumn from './components/column/CardColumn.tsx';
import TaskifyHeader from './components/header/TaskifyHeader.tsx';

function App() {

    return (
        <>
            <TaskifyHeader />
            <main>
                <CardColumn />
            </main>
        </>
    );
}

export default App;
