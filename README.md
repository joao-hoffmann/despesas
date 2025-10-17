
# Controle de Despesas - Expo (React Native)

Projeto de exemplo para a atividade prática: **Controle de Despesas Pessoais** (CRUD) usando **MockAPI**.

## Instruções rápidas

1. Instale dependências:
   ```bash
   npm install
   ```
2. Inicie o Expo:
   ```bash
   npx expo start
   ```
3. Abra no celular com **Expo Go** (escaneie o QR code) ou rode no web/emulador.

## IMPORTANT: configurar a API
- Crie um projeto em https://mockapi.io/
- Adicione um recurso chamado `expenses` com campos:
  - `title` (string)
  - `amount` (number / string)
  - `category` (string)
  - `date` (string)
- Copie a URL do recurso e substitua o valor de `API_URL` em `services/api.js`.

Exemplo de URL (substitua pela sua):  
`https://your-mockapi-url.mockapi.io/expenses`

## Estrutura
- App.js
- screens/HomeScreen.js
- screens/FormScreen.js
- components/ExpenseItem.js
- services/api.js
- README.md

