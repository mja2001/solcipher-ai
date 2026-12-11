import { useState, useEffect } from 'react'
import { useAuth } from './hooks/useAuth'
import Landing from './components/Landing'
import SignIn from './components/SignIn'
import DLPWorkspace from './components/DLPWorkspace'
import Header from './components/Header'

type AppView = 'landing' | 'signin' | 'app'

function App() {
  const { user, logout } = useAuth()
  const [appView, setAppView] = useState<AppView>('landing')

  useEffect(() => {
    if (user) {
      setAppView('app')
    } else if (appView === 'app') {
      setAppView('landing')
    }
  }, [user])

  const handleSignInClick = () => setAppView('signin')
  const handleGetStarted = () => setAppView('signin')
  const handleLogout = () => {
    logout()
    setAppView('landing')
  }

  return (
    <div className="app">
      <Header
        user={user}
        onLogout={handleLogout}
        page={appView === 'landing' ? 'landing' : 'workspace'}
        onSignInClick={handleSignInClick}
      />
      
      {appView === 'landing' && (
        <Landing onGetStarted={handleGetStarted} />
      )}
      
      {appView === 'signin' && (
        <SignIn onSignInSuccess={() => setAppView('app')} />
      )}
      
      {appView === 'app' && user && (
        <DLPWorkspace user={user} />
      )}
    </div>
  )
}

export default App
