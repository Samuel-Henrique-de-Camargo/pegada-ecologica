'use client';

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Home,
  Quiz,
  Assessment,
  Info,
  EmojiNature,
} from '@mui/icons-material';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface NavegacaoPrincipalProps {
  title?: string;
}

export default function NavegacaoPrincipal({ title = 'Pegada Ecológica' }: NavegacaoPrincipalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuItems = [
    { label: 'Início', href: '/', icon: <Home /> },
    { label: 'Questionário', href: '/questionario', icon: <Quiz /> },
    { label: 'Resultado', href: '/resultado', icon: <Assessment /> },
    { label: 'Sobre', href: '/sobre', icon: <Info /> },
  ];

  const handleNavigation = (href: string) => {
    router.push(href);
    setDrawerOpen(false);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const isCurrentPage = (href: string) => {
    return pathname === href;
  };

  return (
    <>
      <AppBar position="sticky" elevation={1}>
        <Toolbar>
          {/* Logo/Título */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexGrow: 1,
              cursor: 'pointer',
            }}
            onClick={() => handleNavigation('/')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleNavigation('/');
              }
            }}
            aria-label="Ir para página inicial"
          >
            <EmojiNature sx={{ fontSize: 32, mr: 1 }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                display: { xs: title === 'Pegada Ecológica' ? 'none' : 'block', sm: 'block' },
              }}
            >
              {title}
            </Typography>
          </Box>

          {/* Menu Desktop */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {menuItems.map((item) => (
                <Button
                  key={item.href}
                  color="inherit"
                  onClick={() => handleNavigation(item.href)}
                  startIcon={item.icon}
                  variant={isCurrentPage(item.href) ? 'outlined' : 'text'}
                  sx={{
                    color: 'white',
                    '&.MuiButton-outlined': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                    '&:focus': {
                      outline: '2px solid white',
                      outlineOffset: '2px',
                    },
                  }}
                  aria-current={isCurrentPage(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Botão Menu Mobile */}
          {isMobile && (
            <IconButton
              color="inherit"
              onClick={toggleDrawer}
              sx={{
                '&:focus': {
                  outline: '2px solid white',
                  outlineOffset: '2px',
                },
              }}
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer Mobile */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: { xs: '100%', sm: 300 },
            maxWidth: '100vw',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          {/* Header do Drawer */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <EmojiNature sx={{ fontSize: 32, mr: 1, color: 'primary.main' }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                Menu
              </Typography>
            </Box>
            
            <IconButton
              onClick={() => setDrawerOpen(false)}
              sx={{
                '&:focus': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: '2px',
                },
              }}
              aria-label="Fechar menu"
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Itens do Menu */}
          <List>
            {menuItems.map((item) => (
              <ListItem
                key={item.href}
                onClick={() => handleNavigation(item.href)}
                sx={{
                  borderRadius: 2,
                  mb: 1,
                  backgroundColor: isCurrentPage(item.href) ? 'primary.light' : 'transparent',
                  color: isCurrentPage(item.href) ? 'white' : 'text.primary',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: isCurrentPage(item.href) ? 'primary.main' : 'grey.100',
                  },
                  '&:focus': {
                    outline: '2px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: '2px',
                  },
                }}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleNavigation(item.href);
                  }
                }}
                aria-current={isCurrentPage(item.href) ? 'page' : undefined}
                role="button"
              >
                <ListItemIcon
                  sx={{
                    color: isCurrentPage(item.href) ? 'white' : 'primary.main',
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isCurrentPage(item.href) ? 600 : 400,
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
