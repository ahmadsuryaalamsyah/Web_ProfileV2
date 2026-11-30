'use client';

import { useEffect, useState } from 'react';
import {
  profile as defaultProfile,
  navItems as defaultNavItems,
  socialLinks as defaultSocialLinks,
  education as defaultEducation,
  organizations as defaultOrganizations,
  experiences as defaultExperiences,
  skillCategories as defaultSkillCategories,
  projects as defaultProjects,
  certificates as defaultCertificates,
  achievements as defaultAchievements,
  careerInterests as defaultCareerInterests,
} from '@/data/profile';

// Deduplicates in-flight / resolved fetches per endpoint during a client session
// so shared endpoints (e.g. /api/profile) fire exactly once in Network -> Fetch/XHR.
const requestCache = new Map<string, Promise<unknown>>();

function fetchSectionOnce<T>(endpoint: string): Promise<T> {
  if (!requestCache.has(endpoint)) {
    const promise = fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} fetching ${endpoint}`);
        }
        return res.json();
      })
      .then((payload) => {
        if (payload?.status === 'success' && payload?.data !== undefined) {
          return payload.data as T;
        }
        throw new Error(`Invalid payload from ${endpoint}`);
      })
      .catch((err) => {
        requestCache.delete(endpoint);
        throw err;
      });

    requestCache.set(endpoint, promise);
  }

  return requestCache.get(endpoint) as Promise<T>;
}

/**
 * Fetches a single section API endpoint on mount while keeping initial SSR fallback data.
 */
export function useSectionData<T>(endpoint: string, initialData: T) {
  const [data, setData] = useState<T>(initialData);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    fetchSectionOnce<T>(endpoint)
      .then((freshData) => {
        if (active) {
          setData(freshData);
        }
      })
      .catch(() => {
        // Keep initial SSR fallback data if network fails
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [endpoint]);

  return { data, isLoading };
}

const initialProfileBundle = {
  profile: defaultProfile,
  navItems: defaultNavItems,
  socialLinks: defaultSocialLinks,
};

const initialEducationBundle = {
  education: defaultEducation,
  organizations: defaultOrganizations,
};

export function useProfileApi() {
  return useSectionData('/api/profile', initialProfileBundle);
}

export function useEducationApi() {
  return useSectionData('/api/education', initialEducationBundle);
}

export function useExperiencesApi() {
  return useSectionData('/api/experiences', defaultExperiences);
}

export function useSkillsApi() {
  return useSectionData('/api/skills', defaultSkillCategories);
}

export function useProjectsApi() {
  return useSectionData('/api/projects', defaultProjects);
}

export function useCertificatesApi() {
  return useSectionData('/api/certificates', defaultCertificates);
}

export function useAchievementsApi() {
  return useSectionData('/api/achievements', defaultAchievements);
}

export function useCareerApi() {
  return useSectionData('/api/career', defaultCareerInterests);
}
