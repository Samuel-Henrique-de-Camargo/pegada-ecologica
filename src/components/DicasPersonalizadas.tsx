'use client';

import {
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  EmojiNature,
  DirectionsCar,
  Bolt,
  Restaurant,
  Water,
  CheckCircle,
  TipsAndUpdates,
} from '@mui/icons-material';

interface DicasPersonalizadasProps {
  classificacao: 'Baixa' | 'Moderada' | 'Alta';
  detalhes: {
    transporte: number;
    energia: number;
    alimentacao: number;
    agua: number;
  };
}

export default function DicasPersonalizadas({ classificacao, detalhes }: DicasPersonalizadasProps) {

  // Encontrar as categorias com maior pontuação para focar as dicas
  const categoriasPrioritarias = Object.entries(detalhes)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([categoria]) => categoria);

  const dicasPorCategoria = {
    transporte: {
      icone: <DirectionsCar color="primary" />,
      titulo: 'Transporte',
      dicas: [
        'Use mais transporte público, bicicleta ou caminhada',
        'Considere trabalho remoto ou híbrido quando possível',
        'Planeje seus trajetos para otimizar rotas',
        'Avalie carona solidária ou carros elétricos',
        'Para viagens longas, prefira trem ao avião quando viável',
      ],
    },
    energia: {
      icone: <Bolt color="warning" />,
      titulo: 'Energia',
      dicas: [
        'Desligue aparelhos da tomada quando não estiver usando',
        'Troque lâmpadas por LED e use luz natural',
        'Ajuste termostato para economizar no ar-condicionado',
        'Considere energia solar ou fornecedores de energia renovável',
        'Use eletrodomésticos eficientes e no horário de tarifa reduzida',
      ],
    },
    alimentacao: {
      icone: <Restaurant color="success" />,
      titulo: 'Alimentação',
      dicas: [
        'Reduza o consumo de carne vermelha gradualmente',
        'Prefira produtos locais e da estação',
        'Diminua o desperdício alimentar planejando suas refeições',
        'Cultive uma horta em casa, mesmo que pequena',
        'Explore receitas vegetarianas saborosas',
      ],
    },
    agua: {
      icone: <Water color="info" />,
      titulo: 'Água',
      dicas: [
        'Tome banhos mais rápidos (5-10 minutos)',
        'Feche a torneira ao escovar os dentes e lavar louça',
        'Colete água da chuva para regar plantas',
        'Conserte vazamentos imediatamente',
        'Use máquina de lavar com carga completa',
      ],
    },
  };

  const dicasGerais = {
    Baixa: {
      cor: 'success',
      titulo: 'Continue assim! 🌱',
      dicas: [
        'Compartilhe suas práticas sustentáveis com amigos',
        'Seja um exemplo em sua comunidade',
        'Continue monitorando sua pegada ecológica',
        'Explore novas tecnologias sustentáveis',
      ],
    },
    Moderada: {
      cor: 'warning',
      titulo: 'Você está no caminho certo! 🌿',
      dicas: [
        'Foque nas áreas com maior pontuação',
        'Implemente mudanças gradualmente',
        'Monitore seu progresso mensalmente',
        'Envolva família e amigos nas mudanças',
      ],
    },
    Alta: {
      cor: 'error',
      titulo: 'Hora de agir! 🌍',
      dicas: [
        'Comece com mudanças pequenas mas consistentes',
        'Priorize as categorias com maior impacto',
        'Estabeleça metas mensais alcançáveis',
        'Busque apoio da comunidade para manter motivação',
      ],
    },
  } as const;

  const dicasClassificacao = dicasGerais[classificacao];

  return (
    <Box>
      <Typography 
        variant="h5" 
        sx={{ 
          mb: 3, 
          fontWeight: 600, 
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
      >
        <TipsAndUpdates color="primary" />
        Dicas Personalizadas
      </Typography>

      {/* Dicas Gerais por Classificação */}
      <Card sx={{ mb: 4, border: dicasClassificacao.cor === 'success' ? '2px solid #4caf50' : dicasClassificacao.cor === 'warning' ? '2px solid #ff9800' : '2px solid #f44336' }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Chip
              icon={<EmojiNature />}
              label={dicasClassificacao.titulo}
              color={dicasClassificacao.cor}
              size="medium"
              sx={{ mr: 2 }}
            />
          </Box>
          
          <Grid container spacing={2}>
            {dicasClassificacao.dicas.map((dica, index) => (
              <Grid size={{ xs: 12, sm: 6 }} key={index}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <CheckCircle 
                    sx={{ 
                      color: dicasClassificacao.cor === 'success' ? '#4caf50' : dicasClassificacao.cor === 'warning' ? '#ff9800' : '#f44336',
                      fontSize: 20,
                      mt: 0.2,
                      flexShrink: 0,
                    }} 
                  />
                  <Typography variant="body2">
                    {dica}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Dicas Específicas por Categoria */}
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, textAlign: 'center' }}>
        Foque nestas áreas prioritárias:
      </Typography>

      <Grid container spacing={3}>
        {categoriasPrioritarias.map((categoria, index) => {
          const dadosCategoria = dicasPorCategoria[categoria as keyof typeof dicasPorCategoria];
          const pontos = detalhes[categoria as keyof typeof detalhes];
          
          return (
            <Grid size={{ xs: 12, md: 6 }} key={categoria}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    {dadosCategoria.icone}
                    <Typography variant="h6" sx={{ ml: 1, fontWeight: 600 }}>
                      {dadosCategoria.titulo}
                    </Typography>
                    <Chip
                      label={`${pontos} pts`}
                      size="small"
                      color={index === 0 ? 'error' : 'warning'}
                      sx={{ ml: 'auto' }}
                    />
                  </Box>

                  <List dense sx={{ py: 0 }}>
                    {dadosCategoria.dicas.slice(0, 4).map((dica, dicaIndex) => (
                      <ListItem key={dicaIndex} sx={{ px: 0, py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <CheckCircle 
                            color="primary" 
                            sx={{ fontSize: 18 }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={dica}
                          primaryTypographyProps={{
                            variant: 'body2',
                            lineHeight: 1.4,
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Mensagem motivacional */}
      <Box
        sx={{
          mt: 4,
          p: 3,
          backgroundColor: 'primary.light',
          color: 'white',
          borderRadius: 2,
          textAlign: 'center',
        }}
      >
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
          Lembre-se: pequenas mudanças fazem grande diferença! 🌱
        </Typography>
        <Typography variant="body1">
          Não tente mudar tudo de uma vez. Escolha 2-3 dicas e pratique por algumas semanas até virarem hábito.
        </Typography>
      </Box>
    </Box>
  );
}
