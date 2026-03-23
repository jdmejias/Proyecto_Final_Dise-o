export type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  timestamp: string;
};

export type UserRole = 'USER55' | 'PROVIDER' | 'ADMIN';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  role: UserRole;
};

export type UserProfile = {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  photoUrl?: string | null;
  ageRange?: string | null;
  city?: string | null;
  interests: string[];
  bio?: string | null;
};

export type Activity = {
  id: string;
  title: string;
  description: string;
  city: string;
  startAt: string;
  endAt: string;
  mode: 'PRESENTIAL' | 'VIRTUAL' | 'HYBRID';
  visibility: 'PUBLIC' | 'PRIVATE';
  capacity: number;
  approved: boolean;
  category?: { id: string; name: string };
  organizer?: { id: string; fullName: string; city?: string };
  _count?: { registrations: number };
  registrations?: Array<{ id: string; user: { id: string; fullName: string; city?: string | null } }>;
};

export type ActivityRegistration = {
  id: string;
  status: string;
  createdAt: string;
  activity: Activity;
};

export type AgendaItem = {
  id: string;
  title: string;
  description?: string | null;
  startsAt: string;
  endsAt: string;
  reminderAt?: string | null;
  sourceActivity?: Activity | null;
};

export type CommunityPost = {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; fullName: string; city?: string };
  comments: Array<{ id: string; content: string; author: { fullName: string } }>;
  reactions: Array<{ id: string; type: string }>;
  images?: string[];
  isHidden?: boolean;
};

export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
};

export type ProviderProfile = {
  id: string;
  userId: string;
  organizationName: string;
  description?: string | null;
  phone?: string | null;
  website?: string | null;
  verified: boolean;
};

export type AdminMetrics = {
  users: number;
  activities: number;
  registrations: number;
  posts: number;
};

export type AdminUser = {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  city?: string | null;
  isActive: boolean;
  createdAt: string;
};
