import routes from '@/routes/router.config';
import { Suspense } from 'react';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import Loading from '@/components/Loading';

// TODO #TASK-FRONTEND-01 
// Create a new route called launches to the page Lauches.

const Routes = () => useRoutes(routes);
const RouterView = () => {
  return (
    <Suspense fallback={<Loading />}>
      <BrowserRouter>
        <Routes />
      </BrowserRouter>
    </Suspense>
  );
};

export default RouterView;
