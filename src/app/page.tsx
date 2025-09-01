'use client';

// Forçar renderização dinâmica
export const dynamic = 'force-dynamic';

import {
  Container,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  EmojiNature,
  Assessment,
  TipsAndUpdates,
  Public,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { recuperarUltimoResultado } from '../utils/localStorage';
import { useEffect, useState } from 'react';
import { ResultadoCalculoRetorno } from '../tipoRetorno/ResultadoCalculoRetorno';

export default function Home() {
  const router = useRouter();
  const [ultimoResultado, setUltimoResultado] = useState<ResultadoCalculoRetorno | null>(null);

  useEffect(() => {
    const resultado = recuperarUltimoResultado();
    setUltimoResultado(resultado);
  }, []);

  const handleComecar = () => {
    router.push('/questionario');
  };

  const handleVerUltimoResultado = () => {
    router.push('/resultado');
  };

  const features = [
    {
      icon: <Assessment color="primary" sx={{ fontSize: 40 }} />,
      title: 'Calcule sua Pegada',
      description: 'Responda perguntas sobre transporte, energia, alimentação e água para descobrir seu impacto ambiental.',
    },
    {
      icon: <Public color="secondary" sx={{ fontSize: 40 }} />,
      title: 'Quantos Planetas?',
      description: 'Descubra quantos planetas Terra seriam necessários se todos vivessem como você.',
    },
    {
      icon: <TipsAndUpdates color="primary" sx={{ fontSize: 40 }} />,
      title: 'Dicas Personalizadas',
      description: 'Receba sugestões específicas para reduzir sua pegada ecológica de forma prática.',
    },
  ];

  return (
    <Box className="bg-gradient-eco min-h-screen">
      <Container maxWidth="lg">
        <Box
          sx={{
            py: { xs: 4, md: 8 },
            textAlign: 'center',
          }}
        >
          {/* Hero Section */}
          <Box sx={{ mb: { xs: 6, md: 10 } }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 3,
              }}
            >
              <EmojiNature 
                sx={{ 
                  fontSize: { xs: 60, md: 80 }, 
                  color: 'primary.main',
                  mr: 2 
                }} 
              />
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(45deg, #2e7d32 30%, #4caf50 90%)',
                  backgroundClip: 'text',
                  textFillColor: 'transparent',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Pegada Ecológica
              </Typography>
            </Box>

            <Typography
              variant="h4"
              component="h2"
              color="text.secondary"
              sx={{ mb: 4, maxWidth: 800, mx: 'auto', lineHeight: 1.4 }}
            >
              Descubra seu impacto no meio ambiente e receba dicas personalizadas
              para um estilo de vida mais sustentável
            </Typography>

            <Box
              sx={{
                display: 'flex',
                gap: 2,
                justifyContent: 'center',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                maxWidth: 500,
                mx: 'auto',
              }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={handleComecar}
                startIcon={<EmojiNature />}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  minWidth: { xs: '100%', sm: 'auto' },
                }}
                aria-label="Iniciar calculadora de pegada ecológica"
              >
                Começar Agora
              </Button>

              {ultimoResultado && (
                <Button
                  variant="outlined"
                  size="large"
                  onClick={handleVerUltimoResultado}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    minWidth: { xs: '100%', sm: 'auto' },
                  }}
                  aria-label="Ver último resultado calculado"
                >
                  Ver Último Resultado
                </Button>
              )}
            </Box>
          </Box>

          {/* Features Section */}
          <Box sx={{ mb: { xs: 6, md: 8 } }}>
            <Typography
              variant="h4"
              component="h2"
              sx={{ mb: 4, color: 'text.primary', fontWeight: 600 }}
            >
              Como Funciona
            </Typography>

            <Grid container spacing={4}>
              {features.map((feature, index) => (
                <Grid size={{ xs: 12, md: 4 }} key={index}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s ease-in-out',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      },
                    }}
                  >
                    <CardContent
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        p: 3,
                        flexGrow: 1,
                      }}
                    >
                      <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                      <Typography
                        variant="h6"
                        component="h3"
                        sx={{ mb: 2, fontWeight: 600 }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        color="text.secondary"
                        sx={{ lineHeight: 1.6 }}
                      >
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Stats Section */}
          <Box
            sx={{
              background: 'linear-gradient(135deg, #2e7d32 0%, #4caf50 100%)',
              borderRadius: 2,
              p: { xs: 3, md: 4 },
              color: 'white',
            }}
          >
            <Typography
              variant="h5"
              component="h2"
              sx={{ mb: 3, fontWeight: 600 }}
            >
              Por que isso importa?
            </Typography>
            
            <Grid container spacing={4}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  1.7
                </Typography>
                <Typography variant="body1">
                  Planetas Terra seriam necessários se todos vivessem como a média mundial
                </Typography>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  70%
                </Typography>
                <Typography variant="body1">
                  Da pegada ecológica vem das escolhas individuais do dia a dia
                </Typography>
              </Grid>
              
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                  50%
                </Typography>
                <Typography variant="body1">
                  De redução possível com mudanças simples de hábitos
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
