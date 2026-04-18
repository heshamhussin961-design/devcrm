import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { Clients } from './components/clients/Clients';
import { Projects } from './components/projects/Projects';
import { Tasks } from './components/tasks/Tasks';
import { Team } from './components/team/Team';
import { Tickets } from './components/tickets/Tickets';
import { Reports } from './components/reports/Reports';
import { ToastContainer } from './components/common/Toast';
import { Code2, ArrowLeft } from 'lucide-react';

function LanguageSelection({ onSelect }: { onSelect: () => void }) {
  const { t, language, setLanguage, dir } = useLanguage();

  return (
    <div
      className="min-h-screen bg-background flex items-center justify-center p-4"
      dir={dir}
    >
      <div className="card max-w-md w-full text-center animate-scale-in">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center">
            <Code2 className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-2">{t('welcome')}</h1>
        <h2 className="text-3xl font-bold text-gradient mb-4">DevCRM</h2>
        <p className="text-muted-foreground mb-8">{t('selectLanguage')}</p>

        {/* Language Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => {
              setLanguage('ar');
              setTimeout(onSelect, 100);
            }}
            className={`w-full py-3 px-4 rounded-lg border-2 transition-all ${
              language === 'ar'
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl">🇸🇦</span>
              <span className="font-medium">{t('arabic')}</span>
            </div>
          </button>

          <button
            onClick={() => {
              setLanguage('en');
              setTimeout(onSelect, 100);
            }}
            className={`w-full py-3 px-4 rounded-lg border-2 transition-all ${
              language === 'en'
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-2xl">🇬🇧</span>
              <span className="font-medium">{t('english')}</span>
            </div>
          </button>
        </div>

        {/* Continue Button */}
        <button
          onClick={onSelect}
          className="btn btn-primary w-full mt-6"
        >
          <ArrowLeft className={`w-5 h-5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          {t('continueBtn')}
        </button>
      </div>
    </div>
  );
}

function MainApp() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isFirstVisit, setIsFirstVisit] = useState(true);

  useEffect(() => {
    const hasVisited = localStorage.getItem('devcrm_visited');
    if (hasVisited) {
      setIsFirstVisit(false);
    }
  }, []);

  const handleContinue = () => {
    localStorage.setItem('devcrm_visited', 'true');
    setIsFirstVisit(false);
  };

  if (isFirstVisit) {
    return <LanguageSelection onSelect={handleContinue} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'clients':
        return <Clients />;
      case 'projects':
        return <Projects />;
      case 'tasks':
        return <Tasks />;
      case 'team':
        return <Team />;
      case 'tickets':
        return <Tickets />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <MainApp />
        <ToastContainer />
      </AppProvider>
    </LanguageProvider>
  );
}

export default App;
