import './App.css'
import ButtonComponent from './components/ButtonComponent'
import HelloComponent from './components/HelloComponent'
import WelcomeComponent from './components/WelcomeComponent'
import UserList from './components/UserList'

function App() {
  return (
    <>
      <div>
        <HelloComponent />
        <WelcomeComponent />
        <ButtonComponent />
      </div>
      <h1>Users</h1>
      <UserList />
    </>
  )
}

export default App
