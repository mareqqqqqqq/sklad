import { createBrowserRouter, Navigate } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { sectionInfo } from '@/components/layout/navigation';
import { ClientsPage } from '@/pages/ClientsPage';
import { EmployeesPage } from '@/pages/EmployeesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { WarehousePage } from '@/pages/WarehousePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/clients" replace /> },
      { path: 'clients/:inn?', element: <ClientsPage />, handle: { title: sectionInfo('clients').label } },
      {
        path: 'employees/:personnelNumber?',
        element: <EmployeesPage />,
        handle: { title: sectionInfo('employees').label },
      },
      { path: 'warehouse', element: <WarehousePage />, handle: { title: sectionInfo('warehouse').label } },
      { path: '*', element: <NotFoundPage />, handle: { title: 'Страница не найдена' } },
    ],
  },
]);
