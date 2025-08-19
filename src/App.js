import React, { useState, useEffect, useCallback } from 'react';
import VehicleList from './components/VehicleList/VehicleList';
import VehicleForm from './components/VehicleForm/VehicleForm';
import './App.css';

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [groupedVehicles, setGroupedVehicles] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('list');

  // Função para agrupar veículos por marca
  const groupVehiclesByBrand = useCallback((vehiclesData) => {
    const grouped = {};
    
    if (Array.isArray(vehiclesData)) {
      vehiclesData.forEach(vehicle => {
        if (vehicle && vehicle.marca) {
          if (!grouped[vehicle.marca]) {
            grouped[vehicle.marca] = [];
          }
          grouped[vehicle.marca].push(vehicle);
        }
      });
    }
    
    setGroupedVehicles(grouped);
  }, []);

  // Função para buscar veículos (usando useCallback para evitar recriações desnecessárias)
  const fetchVehicles = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('https://wswork.com.br/cars.json');
      if (!response.ok) {
        throw new Error('Falha ao carregar os veículos');
      }
      const data = await response.json();
      
      // Verificar se a resposta é um objeto e converter para array se necessário
      let vehiclesArray = [];
      if (Array.isArray(data)) {
        vehiclesArray = data;
      } else if (typeof data === 'object' && data !== null) {
        // Se for um objeto, extrair os valores
        vehiclesArray = Object.values(data);
        // Se os valores também são objetos, achatar o array
        if (vehiclesArray.length > 0 && typeof vehiclesArray[0] === 'object') {
          vehiclesArray = vehiclesArray.flatMap(brand => Object.values(brand));
        }
      }
      
      setVehicles(vehiclesArray);
      groupVehiclesByBrand(vehiclesArray);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [groupVehiclesByBrand]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]); // Agora fetchVehicles é uma dependência estável

  const handleAddVehicle = (newVehicle) => {
    const updatedVehicles = [...vehicles, newVehicle];
    setVehicles(updatedVehicles);
    groupVehiclesByBrand(updatedVehicles);
    setActiveTab('list');
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Carregando veículos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error-container">
          <h2>Erro ao carregar dados</h2>
          <p>{error}</p>
          <button onClick={fetchVehicles} className="retry-button">
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Catálogo de Veículos</h1>
        <nav className="nav">
          <button 
            className={activeTab === 'list' ? 'active-tab' : ''}
            onClick={() => setActiveTab('list')}
          >
            Listagem
          </button>
          <button 
            className={activeTab === 'form' ? 'active-tab' : ''}
            onClick={() => setActiveTab('form')}
          >
            Adicionar Veículo
          </button>
        </nav>
      </header>
      
      <main className="main">
        {activeTab === 'list' ? (
          <VehicleList groupedVehicles={groupedVehicles} />
        ) : (
          <VehicleForm onAddVehicle={handleAddVehicle} />
        )}
      </main>
      
      <footer className="footer">
        <p>Total de veículos: {vehicles.length}</p>
        <p>Total de marcas: {Object.keys(groupedVehicles).length}</p>
      </footer>
    </div>
  );
}

export default App;