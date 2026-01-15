
import './App.css'
import { Routes } from 'react-router'
import { Route } from 'react-router'
import LandingPage from './pages/LandingPage'
import AuthForm from './pages/AuthForm'
import UserHomePage from "./pages/UserHomePage"

import UserMessagePage from "./pages/UserMessagePage"
import UserNotificationPage from "./pages/UserNotificationpage"
import UserPostPage from "./pages/UserPostPage"
import NotFound from './pages/NotFound'
import ProtectedRoutes from './pages/ProtectedRoutes'
import UserHomeComponent from './pages/user/UserHomeComponent'
import LoadingPage from './pages/LoadingPage'
import { Provider } from './components/ui/provider.jsx'
import QuestionPage from './pages/questionPage/QuestionPage.jsx'

function App() {

  return (
    <>
    <Provider>
    
    <Routes>
      <Route path='/' element={<LandingPage></LandingPage>}></Route>
      <Route path='/login' element={<AuthForm></AuthForm>}></Route>
     
      
      <Route path='/register' element={<AuthForm></AuthForm>}>
     
      </Route> 
    
      <Route path='/user' element={<ProtectedRoutes></ProtectedRoutes>}>

    

          <Route path='/user/home' element={<UserHomePage></UserHomePage>}>
          <Route path='/user/home/chats' element={<UserHomeComponent></UserHomeComponent>}></Route>
          <Route path='/user/home/message' element={<UserMessagePage></UserMessagePage>}></Route>
          <Route path='/user/home/notification' element={<UserNotificationPage></UserNotificationPage>}></Route>
          <Route path='/user/home/questions' element={<QuestionPage></QuestionPage>}></Route>
          </Route>
         
          <Route path='/user/post' element={<UserPostPage></UserPostPage>}></Route>
          

      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
    </Provider>
    </>
  )
}

export default App
