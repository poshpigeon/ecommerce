import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { writeClient } from '@/shared/lib/sanity';
import { rateLimit } from '@/shared/lib/rateLimit';

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Admin Login',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const normalizedEmail = (credentials.email as string).trim().toLowerCase();

        // Rate limit login attempts to prevent brute-force attacks (5 attempts per 5 minutes per email)
        const limitCheck = rateLimit(normalizedEmail, 'admin-login', 5, 300000);
        if (!limitCheck.success) {
          console.warn(`[Security Alert] Rate limit exceeded for admin login attempt on email: ${normalizedEmail}`);
          return null;
        }

        try {
          // Query Sanity for the admin user
          const admin = await writeClient.fetch(`
            *[_type == "adminUser" && email == $email][0]
          `, { email: normalizedEmail });

          if (!admin) {
            return null;
          }

          const isValid = await bcrypt.compare(credentials.password as string, admin.password);

          if (!isValid) {
            return null;
          }

          return {
            id: admin._id,
            email: admin.email,
            name: admin.name,
            role: 'admin',
          };
        } catch (error) {
          console.error('[Auth Debug] Auth error occurred:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        (token as any).role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).role = (token as any).role;
      }
      return session;
    },
  },
  pages: {
    signIn: '/admin/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.AUTH_SECRET,
});
