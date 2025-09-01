'use client';

import {
  Typography,
  Box,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Card,
  CardContent,
} from '@mui/material';
import {
  DirectionsCar,
  Bolt,
  Restaurant,
  Water,
} from '@mui/icons-material';
import { BlocoQuestionario as BlocoQuestionarioType } from '../tipoRetorno/QuestionarioRetorno';

interface BlocoQuestionarioProps {
  bloco: BlocoQuestionarioType;
  respostas: { [questaoId: string]: string };
  onRespostaChange: (questaoId: string, opcaoId: string) => void;
}

const iconesPorCategoria = {
  transporte: DirectionsCar,
  energia: Bolt,
  alimentacao: Restaurant,
  agua: Water,
};

export default function BlocoQuestionario({
  bloco,
  respostas,
  onRespostaChange,
}: BlocoQuestionarioProps) {

  const IconeCategoria = iconesPorCategoria[bloco.categoria];

  return (
    <Box>
      {/* Header do Bloco */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          mb: 3,
          p: 2,
          backgroundColor: 'primary.light',
          borderRadius: 2,
          color: 'white',
        }}
      >
        <IconeCategoria sx={{ fontSize: 40, mr: 2 }} />
        <Box>
          <Typography
            variant="h4"
            component="h2"
            sx={{ fontWeight: 600, mb: 0.5 }}
          >
            {bloco.titulo}
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            {bloco.descricao}
          </Typography>
        </Box>
      </Box>

      {/* Questões */}
      <Box sx={{ space: 3 }}>
        {bloco.questoes.map((questao, index) => (
          <Card
            key={questao.id}
            sx={{
              mb: 3,
              border: '1px solid',
              borderColor: respostas[questao.id] ? 'primary.main' : 'divider',
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                borderColor: 'primary.light',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              },
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <FormControl component="fieldset" sx={{ width: '100%' }}>
                <FormLabel
                  component="legend"
                  sx={{
                    color: 'text.primary',
                    fontWeight: 600,
                    mb: 2,
                    '&.Mui-focused': {
                      color: 'primary.main',
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    component="span"
                    sx={{ fontWeight: 600 }}
                  >
                    {index + 1}. {questao.titulo}
                  </Typography>
                </FormLabel>

                {questao.descricao && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {questao.descricao}
                  </Typography>
                )}

                <RadioGroup
                  name={questao.id}
                  value={respostas[questao.id] || ''}
                  onChange={(event) => onRespostaChange(questao.id, event.target.value)}
                  sx={{ mt: 1 }}
                >
                  {questao.opcoes.map((opcao) => (
                    <FormControlLabel
                      key={opcao.id}
                      value={opcao.id}
                      control={
                        <Radio
                          sx={{
                            '&:hover': {
                              backgroundColor: 'primary.light',
                              opacity: 0.1,
                            },
                          }}
                        />
                      }
                      label={
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                          <Typography variant="body1">
                            {opcao.texto}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              color: 'text.secondary',
                              backgroundColor: 'grey.100',
                              px: 1,
                              py: 0.5,
                              borderRadius: 1,
                              ml: 2,
                              minWidth: 'fit-content',
                            }}
                          >
                            {opcao.valor} pts
                          </Typography>
                        </Box>
                      }
                      sx={{
                        m: 0,
                        py: 1,
                        px: 2,
                        borderRadius: 1,
                        '&:hover': {
                          backgroundColor: 'grey.50',
                        },
                        '& .MuiFormControlLabel-label': {
                          width: '100%',
                        },
                      }}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
