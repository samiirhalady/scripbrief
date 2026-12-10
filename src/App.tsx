import { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  Newspaper,
  BarChart3,
  LineChart,
  Calculator,
  Settings,
  Menu,
  LogOut,
  Laptop,
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import {
  AIConfig,
  AppMode,
  NavSection,
  PromptTemplate,
  SavedThesis,
} from './types/scripbrief';
import {
  AuthUser,
  MAX_DEVICES_PER_USER,
  signOutCurrentDevice,
  subscribeToAuthSession,
  tryCompleteEmailLinkSignIn,
} from './lib/authAdapter';
import { DEFAULT_PROMPTS } from './data/prompts';
import { PRACTICE_CASES } from './data/practiceData';
import { BrandLogo } from './components/BrandLogo';
import { LoginPanel } from './components/LoginPanel';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Select } from './components/ui/input';
import { Sheet } from './components/ui/sheet';
import { OverviewModule } from './components/modules/OverviewModule';
import { PromptLabModule } from './components/modules/PromptLabModule';
import { NewsPolicyModule } from './components/modules/NewsPolicyModule';
import { FundamentalsModule } from './components/modules/FundamentalsModule';
import { TechnicalsModule } from './components/modules/TechnicalsModule';
import { RiskJournalModule } from './components/modules/RiskJournalModule';
import { SettingsModule } from './components/modules/SettingsModule';

const NAV_ITEMS: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'prompt-lab', label: 'Prompt Lab (S1)', icon: ShieldCheck },
  { id: 'news-policy', label: 'News & Policy (S2)', icon: Newspaper },
  { id: 'fundamentals', label: 'Fundamentals (S3)', icon: BarChart3 },
  { id: 'technicals', label: 'Technicals (S4)', icon: LineChart },
  { id: 'risk-journal', label: 'Risk & Journal (S5)', icon: Calculator },
  { id: 'settings', label: 'AI & Prompts (S6)', icon: Settings },
];

const DEFAULT_AI_CONFIG: AIConfig = {
  provider: 'copy',
  apiKey: '',
  model: '',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const isDemoLink =
    typeof window !== 'undefined' &&
    ['1', 'true'].includes(new URLSearchParams(window.location.search).get('demo') ?? '');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [blockedUser, setBlockedUser] = useState<AuthUser | null>(null);
  const [section, setSection] = useState<NavSection>('overview');
  const [mode, setMode] = useState<AppMode>('practice');
  const [caseId, setCaseId] = useState<string>(PRACTICE_CASES[0].id);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [aiConfig, setAiConfig] = useState<AIConfig>(() =>
    loadStored('scripbrief_ai_config', DEFAULT_AI_CONFIG)
  );
  const [prompts, setPrompts] = useState<PromptTemplate[]>(() =>
    loadStored('scripbrief_prompts', DEFAULT_PROMPTS)
  );
  const [theses, setTheses] = useState<SavedThesis[]>(() =>
    loadStored('scripbrief_theses', [])
  );

  useEffect(() => {
    if (isDemoLink) {
      setAuthReady(true);
      return;
    }
    tryCompleteEmailLinkSignIn()
      .then((res) => {
        if (res?.status === 'ok') {
          setUser(res.user);
          toast.success('Signed in via Email Link.');
        } else if (res?.status === 'device_limit_reached') {
          setBlockedUser(res.user);
        }
      })
      .catch((err) => {
        toast.error(err instanceof Error ? err.message : 'Email link sign-in failed.');
      });

    const unsub = subscribeToAuthSession(
      (u) => {
        setUser(u);
        setAuthReady(true);
      },
      (blocked) => {
        setBlockedUser(blocked);
        setUser(null);
        setAuthReady(true);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    localStorage.setItem('scripbrief_ai_config', JSON.stringify(aiConfig));
  }, [aiConfig]);

  useEffect(() => {
    localStorage.setItem('scripbrief_prompts', JSON.stringify(prompts));
  }, [prompts]);

  useEffect(() => {
    localStorage.setItem('scripbrief_theses', JSON.stringify(theses));
  }, [theses]);

  const activeCase = PRACTICE_CASES.find((c) => c.id === caseId) ?? PRACTICE_CASES[0];
  const getPrompt = (id: string) =>
    prompts.find((p) => p.id === id) ?? DEFAULT_PROMPTS.find((p) => p.id === id)!;

  const handleModeToggle = (next: AppMode) => {
    setMode(next);
    toast.success(
      next === 'practice'
        ? 'Switched to Practice Sandbox (sample A-Group data).'
        : 'Switched to Live Mode (your own data & tickers).'
    );
  };

  const handleUpdatePrompt = (updated: PromptTemplate) => {
    setPrompts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    toast.success(`Updated prompt: ${updated.title}`);
  };

  const handleDeleteThesis = (id: string) => {
    setTheses((prev) => prev.filter((t) => t.id !== id));
    toast.success('Thesis removed.');
  };

  const handleSignOut = async () => {
    await signOutCurrentDevice(user?.uid);
    setUser(null);
    toast.success('Signed out of this device.');
  };

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] text-sm text-slate-600">
        Checking session...
      </div>
    );
  }

  if (!isDemoLink && !user) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <LoginPanel initialBlockedUser={blockedUser} onAuthenticated={(u) => setUser(u)} />
      </>
    );
  }

  const pageTitle = NAV_ITEMS.find((n) => n.id === section)?.label ?? 'ScripBrief';

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-teal-200 bg-gradient-to-r from-[#F0FDFA] to-[#FFFBEB] p-2.5">
          <BrandLogo size={36} />
          <div>
            <div className="text-base font-bold tracking-tight text-[#134E4A]">ScripBrief</div>
            <div className="text-[11px] font-medium text-[#B45309]">AI Equity Research Desk</div>
          </div>
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileNavOpen(false);
                }}
                className={`flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#134E4A] text-white'
                    : 'text-slate-700 hover:bg-[#F0FDFA] hover:text-[#134E4A]'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3">
        {user ? (
          <div className="rounded-lg border border-stone-200 bg-[#FAF8F5] p-3 text-xs">
            <div className="truncate font-semibold text-slate-900">
              {user.email ?? user.mobile}
            </div>
            <div className="mt-1 flex items-center justify-between text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Laptop className="h-3.5 w-3.5" />
                {user.devices.length}/{MAX_DEVICES_PER_USER} devices
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1 font-medium text-[#134E4A] hover:underline"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs">
            <div className="font-semibold text-amber-900">Demo Preview Mode</div>
            <div className="mt-1 flex items-center justify-between text-amber-800">
              <span>No login required</span>
              <a
                href="/"
                className="font-medium text-[#134E4A] underline"
              >
                Sign in
              </a>
            </div>
          </div>
        )}

        <div className="rounded-lg border border-teal-200/80 bg-[#F0FDFA] p-3 text-xs text-slate-700">
          <div className="font-semibold text-[#134E4A]">Educational Tool Only</div>
          <p className="mt-1 leading-relaxed">
            ScripBrief structures research &amp; risk math. Not SEBI-registered investment advice.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAF8F5] text-slate-900">
      <Toaster position="top-right" richColors />

      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-teal-200/80 bg-gradient-to-b from-white via-white to-[#F0FDFA]/50 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile Slide-Out Sidebar */}
      <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
        {SidebarContent}
      </Sheet>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-1 w-full bg-gradient-to-r from-[#134E4A] via-[#0D9488] to-[#D97706]" />
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 bg-white/95 px-6 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold text-slate-900">{pageTitle}</h1>
            <Badge variant={mode === 'practice' ? 'warning' : 'success'}>
              {mode === 'practice' ? 'Practice Mode' : 'Live Mode'}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {mode === 'practice' && (
              <div className="w-48">
                <Select
                  aria-label="Practice Case Study"
                  value={caseId}
                  onChange={(e) => setCaseId(e.target.value)}
                >
                  {PRACTICE_CASES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.ticker} — {c.sector.split(',')[0]}
                    </option>
                  ))}
                </Select>
              </div>
            )}

            <div className="inline-flex rounded-lg border border-teal-200 bg-[#F0FDFA] p-1">
              <button
                type="button"
                onClick={() => handleModeToggle('practice')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'practice' ? 'bg-[#D97706] text-white shadow-sm' : 'text-slate-700 hover:text-[#134E4A]'
                }`}
              >
                Practice
              </button>
              <button
                type="button"
                onClick={() => handleModeToggle('live')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'live' ? 'bg-[#134E4A] text-white shadow-sm' : 'text-slate-700 hover:text-[#134E4A]'
                }`}
              >
                Live
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-6">
          {section === 'overview' && (
            <OverviewModule
              mode={mode}
              theses={theses}
              onNavigate={setSection}
              onDeleteThesis={handleDeleteThesis}
            />
          )}
          {section === 'prompt-lab' && (
            <PromptLabModule
              mode={mode}
              activeCase={activeCase}
              aiConfig={aiConfig}
              promptTemplate={getPrompt('hallucination-guard')}
            />
          )}
          {section === 'news-policy' && (
            <NewsPolicyModule
              mode={mode}
              activeCase={activeCase}
              aiConfig={aiConfig}
              newsPrompt={getPrompt('news-fact-check')}
              policyPrompt={getPrompt('govt-policy-mapper')}
            />
          )}
          {section === 'fundamentals' && (
            <FundamentalsModule
              mode={mode}
              activeCase={activeCase}
              aiConfig={aiConfig}
              promptTemplate={getPrompt('fundamental-bear-case')}
              insiderPrompt={getPrompt('insider-bulk-check')}
              peerPrompt={getPrompt('peer-comparison')}
              onSaveThesis={(t) => setTheses((prev) => [t, ...prev])}
            />
          )}
          {section === 'technicals' && (
            <TechnicalsModule
              mode={mode}
              activeCase={activeCase}
              aiConfig={aiConfig}
              promptTemplate={getPrompt('technical-structure-brief')}
            />
          )}
          {section === 'risk-journal' && (
            <RiskJournalModule
              mode={mode}
              aiConfig={aiConfig}
              promptTemplate={getPrompt('tradebook-leak-audit')}
            />
          )}
          {section === 'settings' && (
            <SettingsModule
              aiConfig={aiConfig}
              prompts={prompts}
              onSaveAIConfig={setAiConfig}
              onUpdatePrompt={handleUpdatePrompt}
              onResetPrompts={() => setPrompts(DEFAULT_PROMPTS)}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
