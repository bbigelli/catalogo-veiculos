import React, { useState } from 'react';
import './VehicleForm.css';

const VehicleForm = ({ onAddVehicle }) => {
  const [formData, setFormData] = useState({
    marca: '',
    veiculo: '',
    ano: '',
    cor: '',
    preco: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.marca.trim()) newErrors.marca = 'Marca é obrigatória';
    if (!formData.veiculo.trim()) newErrors.veiculo = 'Veículo é obrigatório';
    if (!formData.ano || formData.ano < 1900 || formData.ano > new Date().getFullYear() + 1) {
      newErrors.ano = 'Ano inválido';
    }
    if (!formData.cor.trim()) newErrors.cor = 'Cor é obrigatória';
    if (!formData.preco || formData.preco <= 0) newErrors.preco = 'Preço deve ser maior que zero';
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    // Generate a simple ID (in a real app, this would come from the backend)
    const newVehicle = {
      id: Date.now(),
      ...formData,
      preco: parseFloat(formData.preco).toFixed(2)
    };
    
    onAddVehicle(newVehicle);
    
    // Reset form
    setFormData({
      marca: '',
      veiculo: '',
      ano: '',
      cor: '',
      preco: ''
    });
    setErrors({});
  };

  return (
    <div className="vehicle-form">
      <h2>Adicionar Novo Veículo</h2>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="marca">Marca</label>
          <input
            type="text"
            id="marca"
            name="marca"
            value={formData.marca}
            onChange={handleChange}
            className={errors.marca ? 'error-input' : ''}
          />
          {errors.marca && <span className="error">{errors.marca}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="veiculo">Modelo do Veículo</label>
          <input
            type="text"
            id="veiculo"
            name="veiculo"
            value={formData.veiculo}
            onChange={handleChange}
            className={errors.veiculo ? 'error-input' : ''}
          />
          {errors.veiculo && <span className="error">{errors.veiculo}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="ano">Ano</label>
          <input
            type="number"
            id="ano"
            name="ano"
            value={formData.ano}
            onChange={handleChange}
            min="1900"
            max={new Date().getFullYear() + 1}
            className={errors.ano ? 'error-input' : ''}
          />
          {errors.ano && <span className="error">{errors.ano}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="cor">Cor</label>
          <input
            type="text"
            id="cor"
            name="cor"
            value={formData.cor}
            onChange={handleChange}
            className={errors.cor ? 'error-input' : ''}
          />
          {errors.cor && <span className="error">{errors.cor}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="preco">Preço (R$)</label>
          <input
            type="number"
            id="preco"
            name="preco"
            value={formData.preco}
            onChange={handleChange}
            step="0.01"
            min="0"
            className={errors.preco ? 'error-input' : ''}
          />
          {errors.preco && <span className="error">{errors.preco}</span>}
        </div>
        
        <button type="submit" className="submit-button">Adicionar Veículo</button>
      </form>
    </div>
  );
};

export default VehicleForm;