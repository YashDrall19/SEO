import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiRequest } from '@/lib/api';

export interface ProjectItem {
  id: string;
  name: string;
  domain_url: string;
  niche: string;
  target_country: string;
  target_language: string;
  created_at: string;
}

export interface ArticleItem {
  id: string;
  project: string;
  keyword: string;
  title: string;
  meta_description: string;
  body_markdown: string;
  status: 'pending_approval' | 'submitted' | 'approved' | 'rejected' | 'published';
  approved_current: boolean;
  created_at: string;
}

export interface SiteCrawlItem {
  id: string;
  root_url: string;
  status: string;
  seo_score: number | null;
  pages_crawled: number;
  created_at: string;
}

export interface BrainEntryItem {
  id: string;
  kind: string;
  title: string;
  content: string;
  created_at: string;
}

interface WorkspaceState {
  projects: ProjectItem[];
  articles: ArticleItem[];
  crawls: SiteCrawlItem[];
  brainEntries: BrainEntryItem[];
  loading: boolean;
  error: string | null;
}

const initialState: WorkspaceState = {
  projects: [],
  articles: [],
  crawls: [],
  brainEntries: [],
  loading: false,
  error: null,
};

function unwrapList<T>(res: { results?: T[] } | T[]): T[] {
  return Array.isArray(res) ? res : res.results ?? [];
}

export const fetchWorkspaceOverview = createAsyncThunk('workspace/fetchOverview', async () => {
  const [projectsRes, articlesRes, crawlsRes] = await Promise.all([
    apiRequest<{ results?: ProjectItem[] } | ProjectItem[]>('/projects/'),
    apiRequest<{ results?: ArticleItem[] } | ArticleItem[]>('/articles/'),
    apiRequest<{ results?: SiteCrawlItem[] } | SiteCrawlItem[]>('/seo-audit/crawls/'),
  ]);
  return {
    projects: unwrapList(projectsRes),
    articles: unwrapList(articlesRes),
    crawls: unwrapList(crawlsRes),
  };
});

export const createWorkspaceProject = createAsyncThunk(
  'workspace/createProject',
  async (payload: { name: string; domain_url?: string; niche?: string }) => {
    return apiRequest<ProjectItem>('/projects/', { method: 'POST', body: payload });
  },
);

export const switchWorkspaceProject = createAsyncThunk('workspace/switchProject', async (projectId: string) => {
  return apiRequest<{ active_project_id: string; project: ProjectItem }>(`/projects/${projectId}/switch/`, {
    method: 'POST',
  });
});

export const triggerWorkspaceCrawl = createAsyncThunk(
  'workspace/triggerCrawl',
  async (payload: { project_id: string; url: string }) => {
    return apiRequest<SiteCrawlItem>('/seo-audit/crawls/run/', { method: 'POST', body: payload });
  },
);

export const createManualArticleAction = createAsyncThunk(
  'workspace/createArticle',
  async (payload: {
    project_id: string;
    keyword: string;
    title: string;
    meta_description: string;
    body_markdown: string;
  }) => {
    return apiRequest<ArticleItem>('/articles/', { method: 'POST', body: payload });
  },
);

export const approveArticleAction = createAsyncThunk(
  'workspace/approveArticle',
  async ({ id, action, note }: { id: string; action: 'submit' | 'approve' | 'reject'; note?: string }) => {
    return apiRequest<ArticleItem>(`/articles/${id}/approval/`, {
      method: 'POST',
      body: { action, note: note || '' },
    });
  },
);

export const fetchBrainEntries = createAsyncThunk<BrainEntryItem[], string | void>(
  'workspace/fetchBrain',
  async (projectId) => {
    const qs = projectId ? `?project_id=${projectId}` : '';
    return apiRequest<BrainEntryItem[]>(`/brain/${qs}`);
  },
);

export const addBrainNoteAction = createAsyncThunk(
  'workspace/addBrainNote',
  async (payload: { project_id?: string; title: string; content: string }) => {
    return apiRequest<BrainEntryItem>('/brain/notes/', { method: 'POST', body: payload });
  },
);

const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkspaceOverview.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWorkspaceOverview.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload.projects;
        state.articles = action.payload.articles;
        state.crawls = action.payload.crawls;
      })
      .addCase(fetchWorkspaceOverview.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load workspace.';
      })
      .addCase(createWorkspaceProject.fulfilled, (state, action) => {
        state.projects.unshift(action.payload);
      })
      .addCase(triggerWorkspaceCrawl.fulfilled, (state, action) => {
        state.crawls.unshift(action.payload);
      })
      .addCase(createManualArticleAction.fulfilled, (state, action) => {
        state.articles.unshift(action.payload);
      })
      .addCase(approveArticleAction.fulfilled, (state, action) => {
        state.articles = state.articles.map((a) => (a.id === action.payload.id ? action.payload : a));
      })
      .addCase(fetchBrainEntries.fulfilled, (state, action) => {
        state.brainEntries = action.payload;
      })
      .addCase(addBrainNoteAction.fulfilled, (state, action) => {
        state.brainEntries.unshift(action.payload);
      });
  },
});

export default workspaceSlice.reducer;
