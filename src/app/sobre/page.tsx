'use client';

import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  ExpandMore,
  EmojiNature,
  Assessment,
  Group,
  Code,
  Security,
  Info,
} from '@mui/icons-material';

// Forçar renderização dinâmica
export const dynamic = 'force-dynamic';

export default function SobrePage() {
  const tecnologias = [
    { nome: 'Next.js', descricao: 'Framework React para produção' },
    { nome: 'TypeScript', descricao: 'JavaScript tipado para maior segurança' },
    { nome: 'Material UI', descricao: 'Componentes de interface moderna' },
    { nome: 'TailwindCSS', descricao: 'Framework CSS utilitário' },
    { nome: 'SQLite + Sequelize', descricao: 'Banco de dados local (opcional)' },
  ];

  const referencias = [
    'Global Footprint Network - footprintnetwork.org',
    'WWF Living Planet Report',
    'IPCC Climate Change Reports',
    'UN Sustainable Development Goals',
    'Carbon Footprint Calculator metodologia',
  ];

  return (
    <Box className="bg-gradient-eco min-h-screen">
      <Container maxWidth="lg">
        <Box sx={{ py: { xs: 3, md: 6 } }}>
          {/* Header */}
          <Box sx={{ mb: 4 }}>

            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <EmojiNature sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
              <Typography
                variant="h3"
                component="h1"
                sx={{ fontWeight: 700, mb: 2, color: 'primary.main' }}
              >
                Sobre o Projeto
              </Typography>
              <Typography variant="h6" color="text.secondary">
                Calculadora de Pegada Ecológica
              </Typography>
            </Box>
          </Box>

          {/* Objetivo do Projeto */}
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Assessment color="primary" sx={{ mr: 2, fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Objetivo do Projeto
                </Typography>
              </Box>
              
              <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
                Esta aplicação foi desenvolvida para conscientizar as pessoas sobre seu impacto ambiental 
                e fornecer dicas práticas para um estilo de vida mais sustentável. A pegada ecológica 
                mede a quantidade de recursos naturais que utilizamos em nosso dia a dia.
              </Typography>

              <Typography variant="body1" sx={{ lineHeight: 1.7 }}>
                Através de um questionário interativo sobre transporte, energia, alimentação e uso da água, 
                calculamos quantos planetas Terra seriam necessários se toda a população mundial vivesse 
                como você. O objetivo é educar e inspirar mudanças positivas para um futuro mais sustentável.
              </Typography>
            </CardContent>
          </Card>

          {/* Como Funciona */}
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Info color="primary" sx={{ mr: 2, fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Como Funciona o Cálculo
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Pontuação
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 3, lineHeight: 1.6 }}>
                    Cada resposta no questionário possui um valor em pontos baseado no impacto 
                    ambiental da ação. A soma de todas as respostas gera sua pontuação total.
                  </Typography>

                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Número de Planetas
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    Calculado pela fórmula: <strong>1 + (Pontuação ÷ 10)</strong>
                    <br />
                    Resultado arredondado para uma casa decimal.
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                    Classificação
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="success.main" sx={{ fontWeight: 600 }}>
                      🟢 Baixa (0-7 pontos): Parabéns! Hábitos sustentáveis.
                    </Typography>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="warning.main" sx={{ fontWeight: 600 }}>
                      🟡 Moderada (8-14 pontos): Considere reduzir carne e energia elétrica.
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="error.main" sx={{ fontWeight: 600 }}>
                      🔴 Alta (15+ pontos): Atenção! Use transporte público e economize recursos.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Stack Técnica */}
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Code color="primary" sx={{ mr: 2, fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Stack Técnica
                </Typography>
              </Box>

              <Grid container spacing={2}>
                {tecnologias.map((tech, index) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                    <Box
                      sx={{
                        p: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        height: '100%',
                      }}
                    >
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        {tech.nome}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {tech.descricao}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          {/* Créditos */}
          <Card sx={{ mb: 4 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Group color="primary" sx={{ mr: 2, fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Créditos e Referências
                </Typography>
              </Box>

              <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
                Este projeto foi desenvolvido como uma aplicação educativa para conscientização ambiental. 
                As metodologias de cálculo são baseadas em pesquisas científicas reconhecidas na área de 
                sustentabilidade e pegada ecológica.
              </Typography>

              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Principais Referências:
              </Typography>

              <List>
                {referencias.map((ref, index) => (
                  <ListItem key={index} sx={{ py: 0.5 }}>
                    <ListItemText
                      primary={ref}
                      primaryTypographyProps={{ variant: 'body2' }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          {/* Política de Privacidade */}
          <Card>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Security color="primary" sx={{ mr: 2, fontSize: 32 }} />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Política de Privacidade
                </Typography>
              </Box>

              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Coleta e Uso de Dados
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    • Suas respostas ao questionário são armazenadas apenas localmente no seu navegador
                    <br />
                    • Não coletamos informações pessoais ou dados identificáveis
                    <br />
                    • O histórico opcional (banco de dados) é armazenado localmente no servidor
                    <br />
                    • Não compartilhamos dados com terceiros
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Armazenamento Local
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    • Utilizamos localStorage para salvar seu último resultado
                    <br />
                    • Você pode limpar esses dados a qualquer momento nas configurações do navegador
                    <br />
                    • Os dados não são sincronizados entre dispositivos
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Cookies e Rastreamento
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                    • Esta aplicação não utiliza cookies de rastreamento
                    <br />
                    • Não implementamos ferramentas de analytics externas
                    <br />
                    • Sua privacidade é totalmente respeitada
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </CardContent>
          </Card>

          <Divider sx={{ my: 4 }} />

          {/* Footer */}
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Desenvolvido com 💚 para um planeta mais sustentável
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              © 2024 Calculadora de Pegada Ecológica
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}