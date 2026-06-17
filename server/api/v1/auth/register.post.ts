import type { RegisterPayload, RegisterResponse } from '~/types/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<RegisterPayload>(event)

  if (!body.email || !body.password || !body.displayName || !body.username) {
    throw createError({ statusCode: 400, message: 'All fields are required' })
  }

  if (body.password.length < 6) {
    throw createError({ statusCode: 400, message: 'Password must be at least 6 characters' })
  }

  const stored = createUser({
    email: body.email,
    username: body.username,
    displayName: body.displayName,
    password: body.password,
  })

  const res: RegisterResponse = {
    user: {
      id: stored.id,
      username: stored.username,
      displayName: stored.displayName,
      avatar: stored.displayName.charAt(0).toUpperCase(),
    },
    token: `tok_${stored.id}_${Date.now()}`,
  }

  return res
})
