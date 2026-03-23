import {
  Activity,
  ActivityRegistration,
  AdminMetrics,
  AdminUser,
  AgendaItem,
  ApiEnvelope,
  AuthTokens,
  CommunityPost,
  NotificationItem,
  ProviderProfile,
  UserProfile,
} from '@/types/api';
import { ACCESS_TOKEN_KEY, getClientAccessToken } from '@/lib/session';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

type RequestOptions = {
  auth?: boolean;
};

async function resolveAccessToken() {
  if (typeof window !== 'undefined') {
    return getClientAccessToken();
  }

  try {
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    return cookieStore.get(ACCESS_TOKEN_KEY)?.value ?? null;
  } catch {
    return null;
  }
}

async function request<T>(path: string, init?: RequestInit, options: RequestOptions = {}): Promise<T> {
  const headers = new Headers({
    'Content-Type': 'application/json',
    ...(init?.headers ?? {}),
  });

  if (options.auth) {
    const token = await resolveAccessToken();
    if (!token) {
      throw new Error('Debes iniciar sesion para continuar.');
    }
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'No fue posible completar la solicitud.');
  }

  const payload = (await response.json()) as ApiEnvelope<T>;
  return payload.data;
}

export async function getActivities(query?: Record<string, string | undefined>) {
  const search = new URLSearchParams();
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value) {
        search.set(key, value);
      }
    });
  }

  const suffix = search.toString() ? `?${search.toString()}` : '';
  return request<Activity[]>(`/activities${suffix}`);
}

export async function getActivityById(id: string) {
  return request<Activity>(`/activities/${id}`);
}

export async function createActivity(payload: {
  title: string;
  description: string;
  city: string;
  startAt: string;
  endAt: string;
  mode: 'PRESENTIAL' | 'VIRTUAL' | 'HYBRID';
  visibility?: 'PUBLIC' | 'PRIVATE';
  capacity: number;
  categoryId: string;
}) {
  return request<Activity>('/activities', { method: 'POST', body: JSON.stringify(payload) }, { auth: true });
}

export async function updateActivity(id: string, payload: Partial<{
  title: string;
  description: string;
  city: string;
  startAt: string;
  endAt: string;
  mode: 'PRESENTIAL' | 'VIRTUAL' | 'HYBRID';
  visibility: 'PUBLIC' | 'PRIVATE';
  capacity: number;
  categoryId: string;
}>) {
  return request<Activity>(`/activities/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }, { auth: true });
}

export async function registerActivity(id: string) {
  return request<ActivityRegistration>(`/activities/${id}/register`, { method: 'POST' }, { auth: true });
}

export async function getMyRegisteredActivities() {
  return request<ActivityRegistration[]>('/activities/me/registered/list', undefined, { auth: true });
}

export async function getCategories() {
  return request<Array<{ id: string; name: string }>>('/categories');
}

export async function getPosts() {
  return request<CommunityPost[]>('/community/posts');
}

export async function getPostById(id: string) {
  const posts = await getPosts();
  const found = posts.find((post) => post.id === id);
  if (!found) {
    throw new Error('No se encontro la publicacion solicitada.');
  }
  return found;
}

export async function createPost(payload: { content: string; images?: string[] }) {
  return request<CommunityPost>('/community/posts', { method: 'POST', body: JSON.stringify(payload) }, { auth: true });
}

export async function createComment(postId: string, payload: { content: string }) {
  return request<{ id: string }>(`/community/posts/${postId}/comments`, { method: 'POST', body: JSON.stringify(payload) }, { auth: true });
}

export async function createReaction(postId: string, payload: { type: 'LIKE' | 'APPLAUSE' | 'LOVE' | 'SUPPORT' }) {
  return request<{ id: string }>(`/community/posts/${postId}/reactions`, { method: 'POST', body: JSON.stringify(payload) }, { auth: true });
}

export async function createRecommendation(payload: { toUserId: string; message: string }) {
  return request<{ id: string }>('/community/recommendations', { method: 'POST', body: JSON.stringify(payload) }, { auth: true });
}

export async function getNotifications() {
  return request<NotificationItem[]>('/notifications', undefined, { auth: true });
}

export async function markNotificationRead(id: string) {
  return request<{ count: number }>(`/notifications/${id}/read`, { method: 'PATCH' }, { auth: true });
}

export async function login(body: { email: string; password: string }) {
  return request<AuthTokens>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function register(body: Record<string, unknown>) {
  return request<AuthTokens>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

export async function getMyProfile() {
  return request<UserProfile>('/users/me', undefined, { auth: true });
}

export async function updateMyProfile(payload: Partial<UserProfile>) {
  return request<UserProfile>('/users/me', { method: 'PATCH', body: JSON.stringify(payload) }, { auth: true });
}

export async function getMyHistory() {
  return request<ActivityRegistration[]>('/users/me/history', undefined, { auth: true });
}

export async function getMyAgenda() {
  return request<AgendaItem[]>('/users/me/agenda', undefined, { auth: true });
}

export async function getCalendarRange(start: string, end: string) {
  const search = new URLSearchParams({ start, end });
  return request<AgendaItem[]>(`/calendar/range?${search.toString()}`, undefined, { auth: true });
}

export async function createAgendaItem(payload: {
  title: string;
  description?: string;
  startsAt: string;
  endsAt: string;
  reminderAt?: string;
}) {
  return request<AgendaItem>('/calendar/items', { method: 'POST', body: JSON.stringify(payload) }, { auth: true });
}

export async function getProviderProfile() {
  return request<ProviderProfile | null>('/providers/me', undefined, { auth: true });
}

export async function upsertProviderProfile(payload: {
  organizationName: string;
  description?: string;
  phone?: string;
  website?: string;
}) {
  return request<ProviderProfile>('/providers/me', { method: 'POST', body: JSON.stringify(payload) }, { auth: true });
}

export async function getProviderDashboard() {
  return request<Activity[]>('/providers/dashboard', undefined, { auth: true });
}

export async function getAdminMetrics() {
  return request<AdminMetrics>('/admin/metrics', undefined, { auth: true });
}

export async function getAdminUsers() {
  return request<AdminUser[]>('/admin/users', undefined, { auth: true });
}

export async function toggleAdminUser(id: string, isActive: boolean) {
  return request<AdminUser>(`/admin/users/${id}/toggle`, { method: 'PATCH', body: JSON.stringify({ isActive }) }, { auth: true });
}

export async function getAdminActivities() {
  return request<Activity[]>('/admin/activities', undefined, { auth: true });
}

export async function approveAdminActivity(id: string, approved: boolean) {
  return request<Activity>(`/admin/activities/${id}/approve`, { method: 'PATCH', body: JSON.stringify({ approved }) }, { auth: true });
}

export async function getAdminPosts() {
  return request<CommunityPost[]>('/admin/posts', undefined, { auth: true });
}

export async function moderateAdminPost(id: string, isHidden: boolean) {
  return request<CommunityPost>(`/admin/posts/${id}/moderate`, { method: 'PATCH', body: JSON.stringify({ isHidden }) }, { auth: true });
}
