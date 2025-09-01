'use client';

import { useState, useEffect } from 'react';

// Forçar renderização dinâmica
export const dynamic = 'force-dynamic';
import { useRouter } from 'next/navigation';
import {
  Container,
  Typography,
  Box,
  Button,
  LinearProgress,
  Paper,

  Stepper,
  Step,
  StepLabel,
  Snackbar,
  Alert,
} from '@mui/material';
import { ArrowBack, ArrowForward, CheckCircle } from '@mui/icons-material';
import { blocosQuestionario } from '../../utils/questoesQuestionario';
import { RespostasQuestionario } from '../../tipoRetorno/QuestionarioRetorno';
import { salvarRespostasTemporarias, recuperarRespostasTemporarias, limparRespostasTemporarias } from '../../utils/localStorage';
import { calcularPegadaEcologica } from '../../utils/calculoPegadaEcologica';
import { salvarUltimoResultado } from '../../utils/localStorage';
import { useResultadoIndividual } from '../../hooks/useHistoricoResultados';
import BlocoQuestionario from '../../components/BlocoQuestionario';

export default function QuestionarioPage() {
  const router = useRouter();
  const { criarResultado } = useResultadoIndividual();
  
  const [blocoAtual, setBlocoAtual] = useState(0);
  const [respostas, setRespostas] = useState<RespostasQuestionario>({
    transporte: {},
    energia: {},
    alimentacao: {},
    agua: {},
  });
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  
  const totalBlocos = blocosQuestionario.length;
  const progresso = ((blocoAtual + 1) / totalBlocos) * 100;

  // Carregar respostas salvas anteriormente
  useEffect(() => {
    const respostasSalvas = recuperarRespostasTemporarias();
    if (respostasSalvas) {
      setRespostas({
        transporte: respostasSalvas.transporte || {},
        energia: respostasSalvas.energia || {},
        alimentacao: respostasSalvas.alimentacao || {},
        agua: respostasSalvas.agua || {},
      });
    }
  }, []);

  // Salvar respostas automaticamente
  useEffect(() => {
    salvarRespostasTemporarias(respostas);
  }, [respostas]);

  const handleRespostaChange = (questaoId: string, opcaoId: string) => {
    const categoria = blocosQuestionario[blocoAtual].categoria;
    
    setRespostas(prev => ({
      ...prev,
      [categoria]: {
        ...prev[categoria],
        [questaoId]: opcaoId,
      },
    }));
  };

  const verificarBlocoCompleto = () => {
    const bloco = blocosQuestionario[blocoAtual];
    const respostasBloco = respostas[bloco.categoria];
    
    return bloco.questoes.every(questao => 
      respostasBloco[questao.id] !== undefined
    );
  };

  const handleProximoBloco = () => {
    if (!verificarBlocoCompleto()) {
      setAlertMessage('Por favor, responda todas as perguntas antes de continuar.');
      setShowAlert(true);
      return;
    }

    if (blocoAtual < totalBlocos - 1) {
      setBlocoAtual(blocoAtual + 1);
    } else {
      finalizarQuestionario();
    }
  };

  const handleBlocoAnterior = () => {
    if (blocoAtual > 0) {
      setBlocoAtual(blocoAtual - 1);
    }
  };

  const finalizarQuestionario = async () => {
    try {
      // Calcular resultado
      const resultado = calcularPegadaEcologica(respostas);
      
      // Salvar resultado no localStorage (obrigatório)
      salvarUltimoResultado(resultado);
      
      // Tentar salvar no banco de dados (opcional - não deve bloquear se falhar)
      try {
        await criarResultado(resultado);
        console.log('Resultado salvo no banco de dados com sucesso');
      } catch (dbError) {
        console.warn('Erro ao salvar no banco de dados (opcional):', dbError);
        // Não mostrar erro ao usuário pois é funcionalidade opcional
      }
      
      // Limpar respostas temporárias
      limparRespostasTemporarias();
      
      // Navegar para resultado
      router.push('/resultado');
    } catch (error) {
      console.error('Erro ao finalizar questionário:', error);
      setAlertMessage('Erro ao processar suas respostas. Tente novamente.');
      setShowAlert(true);
    }
  };



  const blocoAtualData = blocosQuestionario[blocoAtual];
  const respostasDoBloco = respostas[blocoAtualData.categoria];

  return (
    <Box className="bg-gradient-eco min-h-screen">
      <Container maxWidth="md">
        <Box sx={{ py: { xs: 2, md: 4 } }}>
          {/* Header */}
          <Box sx={{ mb: 4 }}>

            <Typography
              variant="h4"
              component="h1"
              sx={{ mb: 2, fontWeight: 600, color: 'primary.main' }}
            >
              Calculadora de Pegada Ecológica
            </Typography>

            {/* Progresso */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Bloco {blocoAtual + 1} de {totalBlocos}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {Math.round(progresso)}% concluído
                </Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={progresso} 
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>

            {/* Stepper */}
            <Stepper activeStep={blocoAtual} sx={{ mb: 4, display: { xs: 'none', md: 'flex' } }}>
              {blocosQuestionario.map((bloco) => (
                <Step key={bloco.categoria}>
                  <StepLabel>
                    {bloco.titulo}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>

          {/* Bloco do Questionário */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 3, md: 4 },
              mb: 3,
              borderRadius: 2,
            }}
          >
            <BlocoQuestionario
              bloco={blocoAtualData}
              respostas={respostasDoBloco}
              onRespostaChange={handleRespostaChange}
            />
          </Paper>

          {/* Navegação */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
            }}
          >
            <Button
              variant="outlined"
              onClick={handleBlocoAnterior}
              disabled={blocoAtual === 0}
              startIcon={<ArrowBack />}
              sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
            >
              Anterior
            </Button>

            <Box sx={{ flexGrow: 1, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                {verificarBlocoCompleto() ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <CheckCircle color="success" fontSize="small" />
                    Bloco concluído
                  </Box>
                ) : (
                  `${Object.keys(respostasDoBloco).length} de ${blocoAtualData.questoes.length} perguntas respondidas`
                )}
              </Typography>
            </Box>

            <Button
              variant="contained"
              onClick={handleProximoBloco}
              endIcon={blocoAtual === totalBlocos - 1 ? <CheckCircle /> : <ArrowForward />}
              sx={{ minWidth: { xs: '100%', sm: 'auto' } }}
            >
              {blocoAtual === totalBlocos - 1 ? 'Finalizar' : 'Próximo'}
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Alert */}
      <Snackbar
        open={showAlert}
        autoHideDuration={4000}
        onClose={() => setShowAlert(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setShowAlert(false)} 
          severity="warning" 
          sx={{ width: '100%' }}
        >
          {alertMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
