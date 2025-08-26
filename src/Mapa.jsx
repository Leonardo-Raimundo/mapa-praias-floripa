import React from 'react';
import { MapContainer, TileLayer, Marker, Tooltip  } from 'react-leaflet';
import { praias } from './dadosPraias';

const centroFloripa = [-27.595, -48.548];
const limitesFloripa = [
  [-27.90, -48.75], // Canto Sudoeste
  [-27.30, -48.25]  // Canto Nordeste
];

function Mapa() {
  return (
    <MapContainer 
      center={centroFloripa} 
      zoom={11} 
      style={{ width: '100vw', height: '100vh' }}
      // ADICIONE ESTAS DUAS PROPRIEDADES
      maxBounds={limitesFloripa}
      minZoom={10}
    >
      {/* O resto do código continua igual */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {praias.map((praia, index) => (
        <Marker key={index} position={praia.coords}>
          <Tooltip>
            {praia.nome}
          </Tooltip>
        </Marker>
      ))}

    </MapContainer>
  );
}

export default Mapa;