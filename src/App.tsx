import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootNavigation from './navigations/RootNavigation';
import { Provider } from 'react-redux';
import { store } from './redux/store';

function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <RootNavigation />
      </Provider>
    </SafeAreaProvider>
  );
}

export default App;
