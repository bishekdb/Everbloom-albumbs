# Authentication Setup Guide

## Overview
This application uses Supabase for authentication. The JSON parsing error you encountered has been fixed by properly configuring the Supabase client and adding better error handling.

## What Was Fixed

### 1. **Supabase Client Configuration**
- Updated all auth pages to use `createClient()` from `@/lib/supabase-client`
- Removed direct imports of the server-side Supabase client in client components
- Added environment variable validation with helpful logging

### 2. **Auth Callback Handler**
- Implemented proper OAuth code exchange using `exchangeCodeForSession()`
- Added better URL parameter detection for auth callbacks
- Improved error handling with descriptive messages
- Fixed the JSON parsing error by properly handling Supabase responses

### 3. **Updated Files**
- `src/app/auth/callback/page.tsx` - Fixed auth callback logic
- `src/app/auth/signin/page.tsx` - Updated Supabase client usage
- `src/app/auth/signup/page.tsx` - Updated Supabase client usage
- `src/app/dashboard/page.tsx` - Updated auth state management
- `src/lib/supabase-client.ts` - Enhanced with error handling
- `src/middleware.ts` - Added for route protection
- `src/lib/api-utils.ts` - Added safe JSON parsing utilities

## Supabase Configuration Required

### In Your Supabase Dashboard:

1. **Authentication Settings** (`Authentication` > `URL Configuration`):
   - **Site URL**: `http://localhost:3000` (for development)
   - **Redirect URLs**: Add the following:
     - `http://localhost:3000/auth/callback`
     - `http://localhost:3000/auth/error`

2. **OAuth Providers** (if using Google/GitHub):
   - Enable the providers in `Authentication` > `Providers`
   - Configure client IDs and secrets for each provider
   - Ensure redirect URLs match your callback endpoint

3. **Email Auth Settings**:
   - Enable email/password authentication
   - Configure email templates if needed
   - Set confirmation settings

## Environment Variables

Make sure your `.env.local` file has:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## How Authentication Works Now

1. **Sign In/Sign Up**:
   - User clicks OAuth provider (Google/GitHub) or uses email/password
   - For OAuth: Redirected to provider's consent page
   - After authentication: Redirected to `/auth/callback`

2. **Auth Callback**:
   - Checks for OAuth code in URL parameters
   - Exchanges code for session using `exchangeCodeForSession()`
   - Sets up user session
   - Redirects to dashboard on success
   - Redirects to error page with message on failure

3. **Protected Routes**:
   - Middleware checks authentication state
   - Redirects unauthenticated users to sign-in
   - Redirects authenticated users away from auth pages

## Testing

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Test email authentication**:
   - Go to `/auth/signin`
   - Enter credentials
   - Should redirect to dashboard on success

3. **Test OAuth authentication**:
   - Go to `/auth/signin`
   - Click Google or GitHub button
   - Complete OAuth flow
   - Should redirect through callback to dashboard

## Troubleshooting

### If you still see "Unexpected token '<', '<!DOCTYPE'..." error:

1. **Check Supabase URL Configuration**:
   - Verify redirect URLs in Supabase dashboard
   - Ensure Site URL matches your app URL

2. **Clear Browser Data**:
   - Clear cookies and local storage
   - Try incognito/private window

3. **Check Console Logs**:
   - Look for environment variable warnings
   - Check for specific error messages

4. **Verify Environment Variables**:
   - Restart dev server after changing `.env.local`
   - Ensure variables are prefixed with `NEXT_PUBLIC_`

### Common Issues:

- **Missing environment variables**: Check console for "Missing" errors
- **CORS errors**: Verify redirect URLs in Supabase dashboard
- **Session not persisting**: Check middleware configuration
- **OAuth provider errors**: Verify provider setup in Supabase dashboard

## Additional Resources

- [Supabase Auth Documentation](https://supabase.com/docs/guides/auth)
- [Next.js + Supabase Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Supabase Auth Helpers](https://supabase.com/docs/guides/auth/auth-helpers/nextjs)
