import { Suspense, lazy } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Footer from './components/Footer'
import Loader from './components/Loader'
import Navbar from './components/Navbar'


const Login = lazy(() => import('./pages/auth/Login'))
const Signup = lazy(() => import('./pages/auth/Signup'))
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'))


const Home = lazy(() => import('./pages/home/Home.jsx'))
const DoctorsList = lazy(() => import('./pages/doctors/DoctorsList'))
const DoctorDetails = lazy(() => import('./pages/doctors/DoctorDetails'))
const BookAppointment = lazy(() => import('./pages/doctors/BookAppointment'))
const Medicines = lazy(() => import('./pages/Medicines'))
const MedicineDetails = lazy(() => import('./pages/MedicineDetails'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const LabTests = lazy(() => import('./pages/LabTests'))
const Emergency = lazy(() => import('./pages/Emergency'))
const Blog = lazy(() => import('./pages/Blog'))
const Contact = lazy(() => import('./pages/Contact'))

// ─── Placeholder Component 
const Placeholder = ({ title }) => (
  <div className='min-h-screen flex items-center justify-center'>
    <div className='text-center'>
      <h1 className='text-4xl font-bold text-teal-600'>{title}</h1>
      <p className='text-gray-500 mt-3'>This page is under development.</p>
    </div>
  </div>
)

// Pages that should NOT show Navbar/Footer
const authRoutes = ['/login', '/signup', '/forgot-password']

function App () {
  const location = useLocation()
  const isAuthPage = authRoutes.includes(location.pathname)

  return (
    <div className='min-h-screen flex flex-col bg-gray-50'>
      {/* Navbar */}
      {!isAuthPage && <Navbar />}

      {/* Main Content */}
      <main className='flex-grow'>
        <Suspense fallback={<Loader />}>
          <Routes>
            {/* ─── Auth Routes ───────────────────────── */}
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/forgot-password' element={<ForgotPassword />} />

            {/* ─── Core Routes ───────────────────────── */}
            <Route path='/' element={<Home />} />
            <Route path='/doctors' element={<DoctorsList />} />
            <Route path='/doctors/:id' element={<DoctorDetails />} />
            <Route
              path='/book-appointment/:doctorId'
              element={<BookAppointment />}
            />

            {/* ─── Medicines & Shop Routes ────────────── */}
            <Route path='/medicines' element={<Medicines />} />
            <Route path='/medicines/:id' element={<MedicineDetails />} />
            <Route path='/medicine/:id' element={<MedicineDetails />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/checkout' element={<Checkout />} />

            {/* ─── Diagnostic & Lab Routes ─────────────── */}
            <Route path='/lab-tests' element={<LabTests />} />

            {/* ─── Emergency Services ──────────────────── */}
            <Route path='/emergency' element={<Emergency />} />

            {/* ─── Blog & Information ───────────────────── */}
            <Route path='/blog' element={<Blog />} />
            <Route path='/contact' element={<Contact />} />

            {/* ─── 404 Page ──────────────────────────── */}
            <Route
              path='*'
              element={
                <div className='min-h-screen flex items-center justify-center'>
                  <div className='text-center'>
                    <h1 className='text-7xl font-bold text-teal-600'>404</h1>
                    <p className='text-xl text-gray-500 mt-3'>Page Not Found</p>
                  </div>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>

      {/* Footer */}
      {!isAuthPage && <Footer />}

      {/* Toast Notifications */}
      <ToastContainer
        position='top-right'
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme='colored'
      />
    </div>
  )
}

export default App
