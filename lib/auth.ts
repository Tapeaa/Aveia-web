import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from './db/prisma'
import bcrypt from 'bcryptjs'
import { UserRole } from '@prisma/client'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        // #region agent log
        if (typeof process !== 'undefined') {
          const fs = require('fs');
          const path = require('path');
          const logPath = path.join(process.cwd(), '..', '.cursor', 'debug.log');
          try {
            const logEntry = JSON.stringify({location:'auth.ts:authorize',message:'Authorize called',data:{hasEmail:!!credentials?.email},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'}) + '\n';
            fs.appendFileSync(logPath, logEntry, 'utf8');
          } catch(e) {}
        }
        // #endregion
        if (!credentials?.email || !credentials?.password) {
          return null
        }
        // #region agent log
        const dbStart = Date.now();
        if (typeof process !== 'undefined') {
          const fs = require('fs');
          const path = require('path');
          const logPath = path.join(process.cwd(), '..', '.cursor', 'debug.log');
          try {
            const logEntry = JSON.stringify({location:'auth.ts:authorize',message:'Before Prisma query',data:{timestamp:Date.now()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'}) + '\n';
            fs.appendFileSync(logPath, logEntry, 'utf8');
          } catch(e) {}
        }
        // #endregion

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        })
        
        // #region agent log
        if (typeof process !== 'undefined') {
          const fs = require('fs');
          const path = require('path');
          const logPath = path.join(process.cwd(), '..', '.cursor', 'debug.log');
          try {
            const logEntry = JSON.stringify({location:'auth.ts:authorize',message:'After Prisma query',data:{duration:Date.now()-dbStart,foundUser:!!user},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'}) + '\n';
            fs.appendFileSync(logPath, logEntry, 'utf8');
          } catch(e) {}
        }
        // #endregion

        if (!user) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        if (!isPasswordValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          image: user.image,
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  callbacks: {
    async jwt({ token, user }) {
      // #region agent log
      if (typeof process !== 'undefined') {
        const fs = require('fs');
        const path = require('path');
        const logPath = path.join(process.cwd(), '..', '.cursor', 'debug.log');
        try {
          const logEntry = JSON.stringify({location:'auth.ts:jwt',message:'JWT callback',data:{hasUser:!!user},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'}) + '\n';
          fs.appendFileSync(logPath, logEntry, 'utf8');
        } catch(e) {
          console.error('Log error jwt:', e);
        }
      }
      // #endregion
      if (user) {
        token.role = (user as any).role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      // #region agent log
      const sessionStart = Date.now();
      if (typeof process !== 'undefined') {
        const fs = require('fs');
        const path = require('path');
        const logPath = path.join(process.cwd(), '..', '.cursor', 'debug.log');
        try {
          const logEntry = JSON.stringify({location:'auth.ts:session',message:'Session callback start',data:{hasToken:!!token},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'}) + '\n';
          fs.appendFileSync(logPath, logEntry, 'utf8');
        } catch(e) {
          console.error('Log error session start:', e);
        }
      }
      // #endregion
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as UserRole
      }
      // #region agent log
      if (typeof process !== 'undefined') {
        const fs = require('fs');
        const path = require('path');
        const logPath = path.join(process.cwd(), '..', '.cursor', 'debug.log');
        try {
          const logEntry = JSON.stringify({location:'auth.ts:session',message:'Session callback end',data:{duration:Date.now()-sessionStart},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'}) + '\n';
          fs.appendFileSync(logPath, logEntry, 'utf8');
        } catch(e) {
          console.error('Log error session end:', e);
        }
      }
      // #endregion
      return session
    },
  },
  pages: {
    signIn: '/login',
  },
}
