import { Route, Routes } from "react-router"
import RootLayout from "./layouts/RootLayout"
import PublicLayout from "./layouts/PublicLayout"
import AdminLayout from "./layouts/AdminLayout"
import AuthLayout from "./layouts/AuthLayout"
import HomePage from "./pages/public/home.page"
import Dashboard from "./pages/admin/dashboard"
import ProfilePage from "./pages/admin/ProfilePage"
import ChatPage from "./pages/admin/ChatPage"
import LoginPage from "./pages/auth/LoginPage"
import Register from "./pages/auth/Register"
import NotFondPage from "./pages/public/NotFondPage"

const App = () => {
  return (
    <Routes>
      <Route element={<RootLayout/>}>
          <Route element={<PublicLayout/>}>

            <Route index element={<HomePage/>}/>
            <Route path="*" element={<NotFondPage/>}/>

          </Route>
          <Route path="admin" element={<AdminLayout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path="profile" element={<ProfilePage/>}/>
            <Route  path="chat" element={<ChatPage/>}/>

          </Route>
          <Route path="auth" element={<AuthLayout/>}>
            <Route path="login" element={<LoginPage/>}/>
            <Route path="register" element={<Register/>}/>
          </Route>


      </Route>

    </Routes>
  )
}

export default App