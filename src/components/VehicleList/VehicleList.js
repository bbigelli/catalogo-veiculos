import React from 'react';
import './VehicleList.css';

const VehicleList = ({ groupedVehicles }) => {
  return (
    <div className="vehicle-list">
      <h2>Veículos por Marca</h2>
      {Object.keys(groupedVehicles).length === 0 ? (
        <p>Nenhum veículo encontrado.</p>
      ) : (
        Object.entries(groupedVehicles).map(([brand, vehicles]) => (
          <div key={brand} className="brand-group">
            <h3 className="brand-title">{brand}</h3>
            <div className="vehicles-grid">
              {vehicles.map(vehicle => (
                <div key={vehicle.id} className="vehicle-card">
                  <div className="vehicle-image">
                    {vehicle.veiculo}
                  </div>
                  <div className="vehicle-info">
                    <h4>{vehicle.veiculo}</h4>
                    <p>Ano: {vehicle.ano}</p>
                    <p>Cor: {vehicle.cor}</p>
                    <p>Preço: R$ {vehicle.preco}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default VehicleList;