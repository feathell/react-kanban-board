import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { GlobalStyle } from './GlobalStyle.js'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()
const root = document.getElementById('root')
createRoot(root).render(
    <QueryClientProvider client={queryClient}>
        <GlobalStyle></GlobalStyle>
        <App></App>
    </QueryClientProvider>
)
