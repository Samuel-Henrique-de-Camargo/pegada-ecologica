# 🌱 Calculadora de Pegada Ecológica

Uma aplicação web responsiva para calcular e conscientizar sobre o impacto ambiental individual, fornecendo dicas personalizadas para um estilo de vida mais sustentável.

![License](https://img.shields.io/badge/license-MIT-green)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)
![Material-UI](https://img.shields.io/badge/Material--UI-0081CB?logo=material-ui&logoColor=white)

## 🎯 Objetivo

Educar e conscientizar as pessoas sobre sua pegada ecológica através de um questionário interativo que calcula quantos planetas Terra seriam necessários se toda a população mundial vivesse com os mesmos hábitos do usuário.

## ✨ Funcionalidades

### 📱 Páginas Principais
- **Home** (`/`) - Página inicial com apresentação e call-to-action
- **Questionário** (`/questionario`) - Formulário interativo com 4 categorias
- **Resultado** (`/resultado`) - Visualização da pontuação e dicas personalizadas
- **Sobre** (`/sobre`) - Informações do projeto e metodologia

### 🧮 Lógica de Cálculo
- **Pontuação**: Somatório das respostas baseado no impacto ambiental
- **Planetas**: Fórmula `1 + (Pontuação ÷ 10)` com 1 casa decimal
- **Classificação**:
  - 🟢 **Baixa** (0-7): "Parabéns! Hábitos sustentáveis"
  - 🟡 **Moderada** (8-14): "Considere reduzir carne e energia elétrica"
  - 🔴 **Alta** (15+): "Atenção! Use transporte público e economize recursos"

### 💾 Persistência de Dados
- **Obrigatória**: localStorage para último resultado
- **Opcional**: SQLite + Sequelize para histórico completo
- **API Routes**: CRUD de resultados (`/api/resultados`)

### 🎨 Interface e UX
- **Design**: Material UI + TailwindCSS
- **Responsividade**: Mobile-first (360px, 768px, 1024px, 1280px+)
- **Acessibilidade**: WCAG 2.1 AA compliance
- **Feedback**: Toasts, alerts e indicadores visuais
- **PWA**: Funcionalidade offline opcional

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/pegada-ecologica.git
cd pegada-ecologica

# Instale as dependências
npm install

# Execute em desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

### Build para Produção
```bash
# Build
npm run build

# Start production
npm start
```

## 🏗️ Stack Técnica

| Tecnologia | Versão | Propósito |
|------------|--------|-----------|
| **Next.js** | 15.x | Framework React full-stack |
| **TypeScript** | 5.x | Tipagem estática |
| **Material UI** | 6.x | Componentes de interface |
| **TailwindCSS** | 4.x | Estilização utilitária |
| **SQLite** | 3.x | Banco de dados local |
| **Sequelize** | 6.x | ORM para Node.js |
| **next-pwa** | - | Progressive Web App |

## 📁 Estrutura de Pastas

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   └── resultados/    # CRUD de resultados
│   ├── questionario/      # Página do questionário
│   ├── resultado/         # Página de resultados
│   ├── sobre/            # Página sobre o projeto
│   ├── layout.tsx        # Layout global
│   └── page.tsx          # Página inicial
├── components/           # Componentes React reutilizáveis
├── database/            # Configuração SQLite + Sequelize
├── hooks/               # Custom hooks
├── tipoRetorno/         # Tipos de retorno de API (separados)
└── utils/               # Utilitários e lógica de negócio
```

## 🎯 Decisões de Arquitetura

### Separação de Tipos
- Tipos de retorno de API ficam em `src/tipoRetorno/`
- Cada tipo em arquivo separado para melhor manutenção
- Nomenclatura clara com sufixo "Retorno"

### Responsividade Mobile-First
- Breakpoints: 360px → 768px → 1024px → 1280px+
- Componentes adaptáveis com Material UI
- Navegação específica para mobile/desktop

### Acessibilidade WCAG 2.1 AA
- **Contraste**: Mínimo 4.5:1 em todos os textos
- **Navegação**: Suporte completo a teclado
- **Screen Readers**: Labels e ARIA adequados
- **Focus**: Indicadores visuais claros
- **Skip Links**: Navegação rápida para conteúdo

### Performance
- **Lighthouse Score**: Meta ≥ 90 em todas as categorias
- **Images**: Otimização automática do Next.js
- **Fonts**: Google Fonts com display swap
- **PWA**: Cache inteligente para uso offline

## 🧪 Testando Acessibilidade

### Ferramentas Recomendadas
- **axe DevTools**: Extension para Chrome/Firefox
- **Lighthouse**: Auditoria integrada no Chrome
- **NVDA/JAWS**: Teste com screen readers
- **Navegação por Teclado**: Tab, Enter, Setas

### Checklist WCAG 2.1 AA
- ✅ Contraste mínimo 4.5:1
- ✅ Texto redimensionável até 200%
- ✅ Navegação por teclado funcional
- ✅ Labels em todos os form controls
- ✅ Skip links para navegação rápida
- ✅ Headings em hierarquia lógica
- ✅ Focus visível em todos os elementos interativos

## 🌍 Deploy

### Vercel (Recomendado)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Outras Opções
- **Netlify**: Drag & drop da pasta `out/`
- **Servidor Node.js**: Para funcionalidade de banco SQLite

> **Nota**: Funcionalidades de banco de dados funcionam apenas em ambientes Node.js

## 📊 Performance

### Meta Lighthouse
- **Performance**: ≥ 90
- **Accessibility**: ≥ 90
- **Best Practices**: ≥ 90
- **SEO**: ≥ 90

### Otimizações Implementadas
- Lazy loading de componentes
- Compressão de imagens
- Minificação automática
- Service Worker para PWA
- Cache estratégico de assets

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-funcionalidade`
3. Commit: `git commit -m 'Adiciona nova funcionalidade'`
4. Push: `git push origin feature/nova-funcionalidade`
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Créditos

### Referências Científicas
- Global Footprint Network
- IPCC Climate Change Reports
- WWF Living Planet Report
- UN Sustainable Development Goals

### Tecnologias Open Source
- Next.js Team
- Material-UI Team
- Vercel Platform
- TailwindCSS Team

---

**Desenvolvido com 💚 para um planeta mais sustentável**

*Calculadora de Pegada Ecológica - 2024*