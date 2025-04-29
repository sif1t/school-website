import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import ContactPage from './pages/ContactPage';
import AdmissionPage from './pages/AdmissionPage';
import TeachingMethodsPage from './pages/TeachingMethodsPage';
import AdmissionDashboard from './pages/admin/AdmissionDashboard';

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Switch>
            <Route path="/" exact component={HomePage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/academics" component={AcademicsPage} />
            <Route path="/teaching-methods" component={TeachingMethodsPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/admission" component={AdmissionPage} />
            <Route path="/admin/admissions" component={AdmissionDashboard} />
          </Switch>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;