'use client';

import { Box } from '@mui/material';
import { Public } from '@mui/icons-material';

interface ComponentePlanetasProps {
  numeroPlanetas: number;
}

export default function ComponentePlanetas({ numeroPlanetas }: ComponentePlanetasProps) {
  
  // Calcular quantos planetas inteiros mostrar (máximo 5 para não sobrecarregar)
  const planetasInteiros = Math.floor(Math.min(numeroPlanetas, 5));
  const planetaFracionario = numeroPlanetas % 1;
  const mostrarFracao = planetaFracionario > 0 && planetasInteiros < 5;
  
  const getPlanetColor = () => {
    if (numeroPlanetas <= 1.5) return '#4caf50'; // success
    if (numeroPlanetas <= 3) return '#ff9800'; // warning
    return '#f44336'; // error
  };

  const getPlanetOpacity = (index: number) => {
    if (index < planetasInteiros) return 1;
    if (index === planetasInteiros && mostrarFracao) return planetaFracionario;
    return 0.2;
  };

  // Se for mais de 5 planetas, mostrar de forma diferente
  if (numeroPlanetas > 5) {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        {[...Array(3)].map((_, index) => (
          <Public
            key={index}
            sx={{
              fontSize: 40,
              color: '#f44336',
              opacity: 1,
            }}
          />
        ))}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: '#f44336',
            color: 'white',
            fontSize: '1rem',
            fontWeight: 'bold',
            ml: 1,
          }}
        >
          +{Math.round((numeroPlanetas - 3) * 10) / 10}
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 0.5,
        minHeight: 50,
      }}
    >
      {[...Array(5)].map((_, index) => (
        <Public
          key={index}
          sx={{
            fontSize: 40,
            color: getPlanetColor(),
            opacity: getPlanetOpacity(index),
            transition: 'all 0.3s ease',
            transform: index < numeroPlanetas ? 'scale(1.1)' : 'scale(1)',
          }}
        />
      ))}
    </Box>
  );
}
