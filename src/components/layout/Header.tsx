import { useLanguage } from '../../context/LanguageContext';
import { Search, Bell, Globe } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { t, language, setLanguage, dir } = useLanguage();

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold">{title}</h1>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={t('search')}
            className="input ps-10 py-2 w-64 bg-secondary"
          />
        </div>

        {/* Language Toggle */}
        <button
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="btn btn-ghost flex items-center gap-2"
          title={language === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
        >
          <Globe className="w-5 h-5" />
          <span className="hidden sm:inline">
            {language === 'ar' ? 'EN' : 'عربي'}
          </span>
        </button>

        {/* Notifications */}
        <button className="relative btn btn-ghost p-2">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 end-1 w-2 h-2 bg-destructive rounded-full" />
        </button>
      </div>
    </header>
  );
}
