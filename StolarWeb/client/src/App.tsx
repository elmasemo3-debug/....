import { Route, Switch } from 'wouter'
import Homepage from './pages/Homepage'
import Gallery from './pages/Gallery'
import Pricing from './pages/Pricing'
import Contact from './pages/Contact'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import { Toaster } from './components/ui/toaster'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Homepage} />
          <Route path="/galerija" component={Gallery} />
          <Route path="/cijene" component={Pricing} />
          <Route path="/kontakt" component={Contact} />
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center animate-fade-in-up">
                <h1 className="text-4xl font-bold mb-4">404</h1>
                <p className="text-muted-foreground">Stranica nije pronađena</p>
              </div>
            </div>
          </Route>
        </Switch>
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}

export default App