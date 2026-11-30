import { NextResponse } from 'next/server';

/**
 * Builds a consistent JSON API response for individual portfolio section endpoints.
 */
export function sectionJsonResponse<T>(section: string, data: T) {
  return NextResponse.json(
    {
      status: 'success',
      section,
      timestamp: new Date().toISOString(),
      data,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    }
  );
}
