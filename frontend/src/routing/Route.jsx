
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import App from '../App.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import EnrollNew from '../pages/EnrollNew.jsx'
import CheckIn from '../pages/CheckIn.jsx'
import SignUp from '../pages/SignUp.jsx'
import SignIn from '../pages/SignIn.jsx' 
import { useContext } from 'react'
import { UserContext} from '../context/UserContext.jsx'

const Route = () => {
let {user}=useContext(UserContext)
//console.log(user);

    const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element:user ?<Dashboard />:<Navigate to={"/signIn"}/> },
      { path: '/checkIn', element:user ? <CheckIn />:<Navigate to={"/signIn"}/> },
      { path: '/enrollNew', element:user ? <EnrollNew />:<Navigate to={"/signIn"}/> },
      { path: '/signUp', element:!user? <SignUp /> :<Navigate to={'/'}/>},
      { path: '/signIn', element:!user? <SignIn />:<Navigate to={'/'}/> }
    ]
  }
])
  return (
    <div>
       <RouterProvider router={router} />
    </div>
  )
}

export default Route
