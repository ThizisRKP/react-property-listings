import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Outlet } from 'react-router-dom';

import Devbar from '@/components/Devbar/Devbar';

// import UseEffectComp from './components/UseEffectComp';
import HomePage from './pages/HomePage';

const queryClient = new QueryClient();
const App = () => {
  return (
    <>
      <div className='fixed bottom-0 left-0 top-0'>
        <Devbar />
      </div>
      <div className='ml-[700px]'>
        <QueryClientProvider client={queryClient}>
          {/* <HomePage /> */}
          <Outlet />
        </QueryClientProvider>
      </div>
    </>
  );
};
export default App;
