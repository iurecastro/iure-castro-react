# ThemeContext

## Descrição
Contexto para gerenciar o tema (claro/escuro) do site.

## Funcionalidades
- Persistência do tema no localStorage
- Detecção automática da preferência do sistema
- Hook para alternar entre temas

## Uso
\`\`\`jsx
import { useTheme } from './contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
\`\`\`
