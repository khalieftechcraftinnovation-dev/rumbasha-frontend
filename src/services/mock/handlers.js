import { BRANCHES } from '@/content/home'

const ok = (data) => ({ status: 200, data })
const fail = (status, message) => ({ status, data: { message } })

const USERS = [
  {
    id: 1,
    name: 'Student',
    email: 'student@mail.com',
    phone: '081234567801',
    password: 'student',
    role: 'student',
    level: 'SMP',
    package: 'Reguler SMP',
    points: 2400,
    rank: 12
  },
  {
    id: 2,
    name: 'Rina Sari',
    email: 'admin@mail.com',
    phone: '081234567802',
    password: 'admin',
    role: 'admin'
  }
]

const leads = []

const publicUser = ({ password, ...user }) => user // eslint-disable-line no-unused-vars
const tokenFor = (user) => `mock.${btoa(`${user.id}:${user.role}`)}.${Date.now()}`
// Bentuk response sama dengan backend: { data }
const envelope = (data) => ok({ data })
const userFromToken = (headers) => {
  try {
    const authHeader = headers?.get?.('Authorization') ?? headers?.Authorization ?? ''
    const token = String(authHeader).replace('Bearer ', '')
    const [id] = atob(token.split('.')[1]).split(':')
    return USERS.find((u) => String(u.id) === id) || null
  } catch {
    return null
  }
}

export const routes = [
  {
    method: 'post',
    path: '/leads',
    handler: ({ body }) => {
      if (!body.phone) return fail(422, 'Phone is required')
      const lead = {
        id: leads.length + 1,
        ...body,
        source: body.source || 'web',
        createdAt: new Date().toISOString()
      }
      leads.push(lead)
      return ok({ message: 'Lead received', lead })
    }
  },
  {
    method: 'post',
    path: '/auth/login',
    handler: ({ body }) => {
      const id = String(body.username || '')
        .trim()
        .toLowerCase()
      const user = USERS.find(
        (u) => (u.email === id || u.phone === id.replace(/\D/g, '')) && u.password === body.password
      )
      if (!user) return fail(401, 'Invalid credentials')
      return envelope({
        access_token: tokenFor(user),
        refresh_token: tokenFor(user),
        user: publicUser(user)
      })
    }
  },
  {
    method: 'get',
    path: '/auth/me',
    handler: ({ headers }) => {
      const user = userFromToken(headers)
      return user ? envelope({ user: publicUser(user) }) : fail(401, 'Unauthorized')
    }
  },
  {
    method: 'post',
    path: '/auth/logout',
    handler: () => envelope(null)
  },
  {
    method: 'get',
    path: '/dashboard',
    handler: ({ headers }) => {
      const user = userFromToken(headers)
      if (!user) return fail(401, 'Unauthorized')
      if (user.role === 'admin') {
        return ok({
          leads: leads.length + 37,
          students: 6124,
          branches: BRANCHES.items.length,
          recentLeads: leads.slice(-5).reverse()
        })
      }
      return ok({
        points: user.points,
        rank: user.rank,
        package: user.package,
        dailyQuiz: { remaining: 2, total: 10 },
        modules: ['Bab 3 — Persamaan Linear', 'Bab 4 — Teks Eksposisi', 'Bab 2 — Sistem Pencernaan']
      })
    }
  }
]
