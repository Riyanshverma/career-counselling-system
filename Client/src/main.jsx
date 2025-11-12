import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './Style/index.css'
import App from './App/App.jsx'
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from './Redux/redux.store'

createRoot(document.getElementById('root')).render(
  <PersistGate persistor={persistor}>
    <Provider store={store}>
      <App />
    </Provider>
  </PersistGate>
)
