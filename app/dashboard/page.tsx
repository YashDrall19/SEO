'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Brain,
  CheckCircle2,
  Circle,
  FileText,
  FolderKanban,
  Globe,
  LogOut,
  Plus,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutUser } from '@/store/slices/authSlice';
import {
  addBrainNoteAction,
  approveArticleAction,
  createManualArticleAction,
  createWorkspaceProject,
  fetchBrainEntries,
  fetchWorkspaceOverview,
  triggerWorkspaceCrawl,
} from '@/store/slices/workspaceSlice';
import { ThemeToggle } from '@/components/theme-toggle';
import { LogoutConfirmDialog } from '@/components/auth/logout-confirm-dialog';

export default function WorkspaceDashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, initialized } = useAppSelector((state) => state.auth);
  const { projects, articles, crawls, brainEntries, loading } = useAppSelector((state) => state.workspace);

  const [logoutOpen, setLogoutOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectUrl, setProjectUrl] = useState('');
  const [projectNiche, setProjectNiche] = useState('');
  const [crawlUrl, setCrawlUrl] = useState('');
  const [articleTitle, setArticleTitle] = useState('');
  const [articleKeyword, setArticleKeyword] = useState('');
  const [articleBody, setArticleBody] = useState('');
  const [brainTitle, setBrainTitle] = useState('');
  const [brainContent, setBrainContent] = useState('');

  useEffect(() => {
    if (initialized && !user) {
      router.replace('/login?next=/dashboard');
    }
  }, [initialized, user, router]);

  useEffect(() => {
    if (user) {
      dispatch(fetchWorkspaceOverview());
      dispatch(fetchBrainEntries());
    }
  }, [dispatch, user]);

  if (!initialized || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base text-muted">
        Verifying session…
      </div>
    );
  }

  const activeProject = projects[0] || null;

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(
        createWorkspaceProject({ name: projectName, domain_url: projectUrl, niche: projectNiche }),
      ).unwrap();
      setProjectName('');
      setProjectUrl('');
      setProjectNiche('');
      toast.success('Project created.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create project.');
    }
  };

  const handleCrawl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject) return toast.error('Create a project first.');
    try {
      await dispatch(triggerWorkspaceCrawl({ project_id: activeProject.id, url: crawlUrl || activeProject.domain_url })).unwrap();
      setCrawlUrl('');
      toast.success('Site crawl queued.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to trigger crawl.');
    }
  };

  const handleCreateArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject) return toast.error('Create a project first.');
    try {
      await dispatch(
        createManualArticleAction({
          project_id: activeProject.id,
          keyword: articleKeyword,
          title: articleTitle,
          meta_description: `${articleKeyword} — RankPilot article`,
          body_markdown: articleBody,
        }),
      ).unwrap();
      setArticleTitle('');
      setArticleKeyword('');
      setArticleBody('');
      toast.success('Article draft created (pending approval).');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create article.');
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(
        addBrainNoteAction({ project_id: activeProject?.id, title: brainTitle, content: brainContent }),
      ).unwrap();
      setBrainTitle('');
      setBrainContent('');
      toast.success('Saved to Project Brain.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to save Brain note.');
    }
  };

  const confirmLogout = async () => {
    setLoggingOut(true);
    const result = await dispatch(logoutUser());
    setLoggingOut(false);
    if (logoutUser.rejected.match(result)) {
      toast.error('Sign-out failed. Please retry.');
      return;
    }
    setLogoutOpen(false);
    router.replace('/login');
  };

  return (
    <div className="min-h-screen bg-base text-primary">
      <header className="border-b border-hair bg-base-2 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[#F8FAFC]">
                <Circle className="h-4 w-4 fill-current" />
              </span>
              <span className="font-display text-lg font-semibold">RankPilot</span>
            </Link>
            <span className="rounded-full border border-hair bg-card px-3 py-1 text-xs font-medium text-muted">
              Workspace · {user.credits} credits
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <button
              onClick={() => setLogoutOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-hair bg-card px-3 text-xs font-semibold text-primary hover:border-accent hover:text-accent"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">SEO Workspace</h1>
          <p className="text-sm text-muted">Signed in as {user.email} ({user.role})</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Projects */}
          <div className="rounded-2xl border border-hair bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <FolderKanban className="h-5 w-5 text-accent" />
              <h2 className="font-bold">Projects ({projects.length})</h2>
            </div>
            <form onSubmit={handleCreateProject} className="mb-4 grid gap-3 sm:grid-cols-3">
              <input
                required
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Project name"
                className="h-10 rounded-md border border-hair bg-base px-3 text-sm"
              />
              <input
                value={projectUrl}
                onChange={(e) => setProjectUrl(e.target.value)}
                placeholder="https://site.com"
                className="h-10 rounded-md border border-hair bg-base px-3 text-sm"
              />
              <div className="flex gap-2">
                <input
                  value={projectNiche}
                  onChange={(e) => setProjectNiche(e.target.value)}
                  placeholder="Niche"
                  className="h-10 w-full rounded-md border border-hair bg-base px-3 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 shrink-0 items-center gap-1 rounded-md bg-accent px-3 text-xs font-semibold text-[#F8FAFC]"
                >
                  <Plus className="h-4 w-4" /> Add
                </button>
              </div>
            </form>
            <div className="space-y-2">
              {projects.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-hair bg-base p-3 text-sm">
                  <div>
                    <p className="font-semibold">{p.name}</p>
                    <p className="text-xs text-muted">{p.domain_url || 'No domain'} · {p.niche || 'General'}</p>
                  </div>
                </div>
              ))}
              {!loading && projects.length === 0 && (
                <p className="text-sm text-muted">Create your first SEO project above.</p>
              )}
            </div>
          </div>

          {/* Site Crawl */}
          <div className="rounded-2xl border border-hair bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-accent" />
              <h2 className="font-bold">Site Audit & Crawls ({crawls.length})</h2>
            </div>
            <form onSubmit={handleCrawl} className="mb-4 flex gap-2">
              <input
                value={crawlUrl}
                onChange={(e) => setCrawlUrl(e.target.value)}
                placeholder={activeProject?.domain_url || 'https://example.com'}
                className="h-10 flex-1 rounded-md border border-hair bg-base px-3 text-sm"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-md bg-accent px-4 text-xs font-semibold text-[#F8FAFC]"
              >
                <Sparkles className="h-3.5 w-3.5" /> Run Crawl
              </button>
            </form>
            <div className="space-y-2">
              {crawls.slice(0, 5).map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-lg border border-hair bg-base p-3 text-sm">
                  <span className="truncate font-medium">{c.root_url}</span>
                  <span className="text-xs text-muted">
                    {c.status} {c.seo_score !== null ? `· ${c.seo_score}/100` : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Articles & Human Approval Gate */}
          <div className="rounded-2xl border border-hair bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-accent" />
              <h2 className="font-bold">Articles & Approval Gate ({articles.length})</h2>
            </div>
            <form onSubmit={handleCreateArticle} className="mb-4 space-y-2.5">
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  required
                  value={articleTitle}
                  onChange={(e) => setArticleTitle(e.target.value)}
                  placeholder="Article title"
                  className="h-10 rounded-md border border-hair bg-base px-3 text-sm"
                />
                <input
                  required
                  value={articleKeyword}
                  onChange={(e) => setArticleKeyword(e.target.value)}
                  placeholder="Target keyword"
                  className="h-10 rounded-md border border-hair bg-base px-3 text-sm"
                />
              </div>
              <textarea
                required
                rows={2}
                value={articleBody}
                onChange={(e) => setArticleBody(e.target.value)}
                placeholder="Markdown draft content…"
                className="w-full rounded-md border border-hair bg-base p-3 text-sm"
              />
              <button type="submit" className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-[#F8FAFC]">
                Create Draft
              </button>
            </form>
            <div className="space-y-2">
              {articles.slice(0, 6).map((a) => (
                <div key={a.id} className="flex items-center justify-between gap-3 rounded-lg border border-hair bg-base p-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{a.title}</p>
                    <p className="text-xs text-muted">{a.keyword} · status: {a.status}</p>
                  </div>
                  {a.status !== 'approved' && a.status !== 'published' && (
                    <button
                      onClick={() => dispatch(approveArticleAction({ id: a.id, action: 'approve', note: 'Approved from workspace' }))}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md border border-accent/40 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent hover:bg-accent hover:text-[#F8FAFC]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Project Brain */}
          <div className="rounded-2xl border border-hair bg-card p-6">
            <div className="mb-4 flex items-center gap-2">
              <Brain className="h-5 w-5 text-accent" />
              <h2 className="font-bold">Project Brain Memory ({brainEntries.length})</h2>
            </div>
            <form onSubmit={handleAddNote} className="mb-4 space-y-2.5">
              <input
                required
                value={brainTitle}
                onChange={(e) => setBrainTitle(e.target.value)}
                placeholder="Rule or brand note title"
                className="h-10 w-full rounded-md border border-hair bg-base px-3 text-sm"
              />
              <textarea
                required
                rows={2}
                value={brainContent}
                onChange={(e) => setBrainContent(e.target.value)}
                placeholder="Context or editorial preference to remember…"
                className="w-full rounded-md border border-hair bg-base p-3 text-sm"
              />
              <button type="submit" className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-[#F8FAFC]">
                Save to Brain
              </button>
            </form>
            <div className="space-y-2">
              {brainEntries.slice(0, 6).map((b) => (
                <div key={b.id} className="rounded-lg border border-hair bg-base p-3 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">{b.kind}</p>
                  <p className="font-semibold">{b.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-muted">{b.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <LogoutConfirmDialog open={logoutOpen} onOpenChange={setLogoutOpen} onConfirm={confirmLogout} loading={loggingOut} />
    </div>
  );
}
