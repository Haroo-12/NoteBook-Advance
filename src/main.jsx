import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import GlobalContext from './ContextApi/GlobalContext.jsx'

createRoot(document.getElementById('root')).render(
<GlobalContext>
    <App />
</GlobalContext>
 
)
