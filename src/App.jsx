import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import { ProtectedRoute, PublicRoute, VerifyRoute } from './components/RouteGuards.jsx'
import SetupNotice from './components/SetupNotice.jsx'
import { isFirebaseConfigured } from './firebase.js'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Register from './pages/Register.jsx'
import VerifyEmail from './pages/VerifyEmail.jsx'
import WatchDetails from './pages/WatchDetails.jsx'
import Watches from './pages/Watches.jsx'

export default function App() {
  if (!isFirebaseConfigured) return <SetupNotice />

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Navigate to="/watches" replace />} />

          {/* Login kora thakle ei page gulo dekhabe na */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Login kora, kintu email verify kora nai */}
          <Route element={<VerifyRoute />}>
            <Route path="/verify-email" element={<VerifyEmail />} />
          </Route>

          {/* Login + verified email chara ei page e dhoka jabe na */}
          <Route element={<ProtectedRoute />}>
            <Route path="/watches" element={<Watches />} />
            <Route path="/watches/:id" element={<WatchDetails />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
