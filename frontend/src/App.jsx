import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Home from './assets/components/frontend/Home';
import Login from './assets/components/backend/Login';
import Dashboard from './assets/components/backend/Dashboard';
import ShowFruitPackages from './assets/components/backend/fruits-package/ShowFruitPackages';
import RequireAuth from './assets/components/common/RequireAuth';
import CreateFruitPackage from './assets/components/backend/fruits-package/CreateFruitPackage';
import EditFruitPackage from './assets/components/backend/fruits-package/EditFruitPackage';
import ViewFruitPackage from './assets/components/backend/fruits-package/ViewFruitPackage';
import ShowPackageCategory from './assets/components/backend/package-category/ShowPackageCategory';
import CreatePackageCategory from './assets/components/backend/package-category/CreatePackageCategory';
import EditPackageCategory from './assets/components/backend/package-category/EditPackageCategory';
import ViewPackageCategory from './assets/components/backend/package-category/ViewPackageCategory';
import ShowReviews from './assets/components/backend/reviews/ShowReviews';
import CreateReviews from './assets/components/backend/reviews/CreateReviews';
import EditReviews from './assets/components/backend/reviews/EditReviews';
import ViewReviews from './assets/components/backend/reviews/ViewReviews';
import OrderEnquiry from './assets/components/backend/OrderEnquiry';
import TermsAndConditions from './assets/components/frontend/TermsAndConditions';
import PrivacyPolicy from './assets/components/frontend/PrivacyPolicy';

import PageNotFound from './assets/components/common/PageNotFound';
import './assets/css/style.scss'
import './assets/css/responsive.css'

function App() {
return (
<>
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/terms-conditions" element={<TermsAndConditions />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/admin/login" element={< Login />} />
      <Route path="/admin" element={<RequireAuth> <Login/> </RequireAuth>} />
      <Route path="/admin/dashboard" element={<RequireAuth> <Dashboard/> </RequireAuth>} />

      <Route path="/admin/fruit-packages" element={<RequireAuth> <ShowFruitPackages /> </RequireAuth>} />
      <Route path="/admin/fruit-packages/create" element={<RequireAuth> <CreateFruitPackage/> </RequireAuth>} />
      <Route path="/admin/fruit-packages/edit/:id" element={<RequireAuth> <EditFruitPackage/> </RequireAuth>} />
      <Route path="/admin/fruit-packages/view/:id" element={<RequireAuth> <ViewFruitPackage/> </RequireAuth>} />

      <Route path="/admin/package-category" element={<RequireAuth> <ShowPackageCategory /> </RequireAuth>} />
      <Route path="/admin/package-category/create" element={<RequireAuth> <CreatePackageCategory/> </RequireAuth>} />
      <Route path="/admin/package-category/edit/:id" element={<RequireAuth> <EditPackageCategory/> </RequireAuth>} />
      <Route path="/admin/package-category/view/:id" element={<RequireAuth> <ViewPackageCategory/> </RequireAuth>} />

      <Route path="/admin/reviews" element={<RequireAuth> <ShowReviews /> </RequireAuth>} />
      <Route path="/admin/reviews/create" element={<RequireAuth> <CreateReviews/> </RequireAuth>} />
      <Route path="/admin/reviews/edit/:id" element={<RequireAuth> <EditReviews/> </RequireAuth>} />
      <Route path="/admin/reviews/view/:id" element={<RequireAuth> <ViewReviews/> </RequireAuth>} />
      
      {/* <Route path="/admin/order-enquiries" element={<RequireAuth> <OrderEnquiry/> </RequireAuth>} /> */}

      <Route path="/*" element={<PageNotFound />} />
    </Routes>
  </BrowserRouter>
  <ToastContainer position='top-right' />
</>
)
}

export default App
