'use client';

import { useEffect, useState } from 'react';

// Forçar renderização dinâmica
export const dynamic = 'force-dynamic';
import { useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Divider,
  Chip,
  CircularProgress,
  useMediaQuery,
  useTheme,
  Alert,
  Paper,
} from '@mui/material';
import {
  Refresh,
  Share,
  EmojiNature,
  TrendingUp,
  TrendingDown,
  Remove,
  Public,
  Assessment,
} from '@mui/icons-material';
import { recuperarUltimoResultado } from '../../utils/localStorage';
import { ResultadoCalculoRetorno } from '../../tipoRetorno/ResultadoCalculoRetorno';
import ComponentePlanetas from '../../components/ComponentePlanetas';
import DicasPersonalizadas from '../../components/DicasPersonalizadas';

export default function ResultadoPage() {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [resultado, setResultado] = useState<ResultadoCalculoRetorno | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const resultadoSalvo = recuperarUltimoResultado();
    
    if (resultadoSalvo) {
      setResultado(resultadoSalvo);
    }
    
    setLoading(false);
  }, []);

  const handleNovoTeste = () => {
    router.push('/questionario');
  };



  const handleCompartilhar = async () => {
    if (navigator.share && resultado) {
      try {
        await navigator.share({
          title: 'Minha Pegada Ecológica',
          text: `Descobri que preciso de ${resultado.numeroPlanetas} planetas! Minha pegada ecológica é ${resultado.classificacao.toLowerCase()}. Faça o teste também!`,
          url: window.location.origin,
        });
      } catch (error) {
        console.log('Erro ao compartilhar:', error);
        // Fallback para clipboard
        copiarParaClipboard();
      }
    } else {
      copiarParaClipboard();
    }
  };

  const copiarParaClipboard = async () => {
    if (!resultado) return;
    
    const texto = `Descobri que preciso de ${resultado.numeroPlanetas} planetas! Minha pegada ecológica é ${resultado.classificacao.toLowerCase()}. Teste a sua: ${window.location.origin}`;
    
    try {
      // Verificar se a API do clipboard está disponível
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(texto);
        alert('Resultado copiado para a área de transferência!');
      } else {
        // Fallback para navegadores mais antigos ou contextos não seguros
        const textArea = document.createElement('textarea');
        textArea.value = texto;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
          const successful = document.execCommand('copy');
          if (successful) {
            alert('Resultado copiado para a área de transferência!');
          } else {
            throw new Error('Comando copy falhou');
          }
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      console.error('Erro ao copiar texto:', err);
      // Como último recurso, mostrar o texto para o usuário copiar manualmente
      prompt('Copie o texto abaixo:', texto);
    }
  };

  const getClassificacaoColor = (classificacao: string): 'success' | 'warning' | 'error' | 'primary' => {
    switch (classificacao) {
      case 'Baixa':
        return 'success';
      case 'Moderada':
        return 'warning';
      case 'Alta':
        return 'error';
      default:
        return 'primary';
    }
  };

  const getClassificacaoIcon = (classificacao: string) => {
    switch (classificacao) {
      case 'Baixa':
        return <TrendingDown />;
      case 'Moderada':
        return <Remove sx={{ transform: 'rotate(90deg)' }} />;
      case 'Alta':
        return <TrendingUp />;
      default:
        return <Assessment />;
    }
  };

  if (loading) {
    return (
      <Box className="bg-gradient-eco min-h-screen flex items-center justify-center">
        <CircularProgress size={60} color="primary" />
      </Box>
    );
  }

  if (!resultado) {
    return (
      <Box className="bg-gradient-eco min-h-screen">
        <Container maxWidth="md">
          <Box sx={{ py: 8, textAlign: 'center' }}>
            <Alert
              severity="info"
              sx={{ mb: 4, textAlign: 'left' }}
            >
              <Typography variant="h6" sx={{ mb: 1 }}>
                Nenhum resultado encontrado
              </Typography>
              <Typography>
                Você ainda não fez o teste de pegada ecológica. Responda o questionário para ver seus resultados!
              </Typography>
            </Alert>

            <Button
              variant="contained"
              size="large"
              onClick={handleNovoTeste}
              startIcon={<EmojiNature />}
            >
              Fazer Teste
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box className="bg-gradient-eco min-h-screen">
      <Container maxWidth="lg">
        <Box sx={{ py: { xs: 3, md: 6 } }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography
              variant={isMobile ? 'h4' : 'h3'}
              component="h1"
              sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}
            >
              Seu Resultado
            </Typography>
            
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Calculado em {new Date(resultado.dataCalculo).toLocaleString('pt-BR')}
            </Typography>

            {/* Ações */}
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={handleNovoTeste}
                startIcon={<Refresh />}
                size={isMobile ? 'small' : 'medium'}
              >
                Novo Teste
              </Button>
              
              <Button
                variant="outlined"
                onClick={handleCompartilhar}
                startIcon={<Share />}
                size={isMobile ? 'small' : 'medium'}
              >
                Compartilhar
              </Button>
            </Box>
          </Box>

          {/* Resultado Principal */}
          <Grid container spacing={4}>
            {/* Pontuação e Planetas */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Public 
                    sx={{ 
                      fontSize: 60, 
                      color: 'primary.main', 
                      mb: 2 
                    }} 
                  />
                  
                  <Typography variant="h2" sx={{ fontWeight: 700, mb: 1, color: 'primary.main' }}>
                    {resultado.numeroPlanetas}
                  </Typography>
                  
                  <Typography variant="h5" sx={{ mb: 3, fontWeight: 500 }}>
                    {resultado.numeroPlanetas === 1 ? 'Planeta' : 'Planetas'}
                  </Typography>
                  
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Seriam necessários se todos vivessem como você
                  </Typography>
                  
                  <ComponentePlanetas numeroPlanetas={resultado.numeroPlanetas} />
                </CardContent>
              </Card>
            </Grid>

            {/* Classificação */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Box sx={{ mb: 3 }}>
                    <Chip
                      icon={getClassificacaoIcon(resultado.classificacao)}
                      label={`Pegada ${resultado.classificacao}`}
                      color={getClassificacaoColor(resultado.classificacao)}
                      size="medium"
                      sx={{ fontSize: '1.1rem', py: 3, px: 2 }}
                    />
                  </Box>
                  
                  <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
                    {resultado.pontuacaoTotal} pontos
                  </Typography>
                  
                  <Paper
                    sx={{
                      p: 2,
                      backgroundColor: 'grey.50',
                      borderRadius: 2,
                    }}
                  >
                    <Typography variant="body1" sx={{ fontStyle: 'italic' }}>
                      &ldquo;{resultado.mensagem}&rdquo;
                    </Typography>
                  </Paper>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Detalhes por Categoria */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, textAlign: 'center' }}>
              Detalhamento por Categoria
            </Typography>
            
            <Grid container spacing={3}>
              {Object.entries(resultado.detalhes).map(([categoria, pontos]) => {
                const categorias = {
                  transporte: { nome: 'Transporte', icone: '🚗' },
                  energia: { nome: 'Energia', icone: '⚡' },
                  alimentacao: { nome: 'Alimentação', icone: '🍽️' },
                  agua: { nome: 'Água', icone: '💧' },
                };
                
                const info = categorias[categoria as keyof typeof categorias];
                const percentual = Math.round((pontos / resultado.pontuacaoTotal) * 100);
                
                return (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={categoria}>
                    <Card>
                      <CardContent sx={{ textAlign: 'center', p: 3 }}>
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          {info.icone}
                        </Typography>
                        
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                          {info.nome}
                        </Typography>
                        
                        <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700, mb: 1 }}>
                          {pontos}
                        </Typography>
                        
                        <Typography variant="body2" color="text.secondary">
                          {percentual}% do total
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Box>

          <Divider sx={{ my: 4 }} />

          {/* Dicas Personalizadas */}
          <DicasPersonalizadas 
            classificacao={resultado.classificacao}
            detalhes={resultado.detalhes}
          />
        </Box>
      </Container>
    </Box>
  );
}
