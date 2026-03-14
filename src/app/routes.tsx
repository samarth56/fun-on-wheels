import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/root-layout';
import { HomePage } from './pages/home';
import { PackagesPage } from './pages/packages';
import { PackageDetailPage } from './pages/package-detail';
import { VehiclesPage } from './pages/vehicles';
import { VehicleDetailPage } from './pages/vehicle-detail';
import { AboutPage } from './pages/about';
import { ContactPage } from './pages/contact';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'packages', Component: PackagesPage },
      { path: 'packages/:id', Component: PackageDetailPage },
      { path: 'vehicles', Component: VehiclesPage },
      { path: 'vehicles/:id', Component: VehicleDetailPage },
      { path: 'about', Component: AboutPage },
      { path: 'contact', Component: ContactPage },
    ],
  },
]);