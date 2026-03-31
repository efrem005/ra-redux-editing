import { ServiceForm } from './components/ServiceForm';
import { ServiceList } from './components/ServiceList';
import { DeleteConfirmationModal } from './components/DeleteConfirmationModal';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Управление услугами</h1>
      <div className="container">
        <ServiceForm />
        <ServiceList />
      </div>
      <DeleteConfirmationModal />
    </div>
  );
}

export default App;
