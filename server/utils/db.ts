interface StoredUser {
  id: string
  email: string
  username: string
  displayName: string
  password: string
}

const users: StoredUser[] = []

let nextId = 1

export function createUser(data: {
  email: string
  username: string
  displayName: string
  password: string
}): StoredUser {
  const existing = users.find((u) => u.username === data.username || u.email === data.email)
  if (existing) {
    throw createError({ statusCode: 409, message: 'Username or email already exists' })
  }

  const user: StoredUser = {
    id: String(nextId++),
    email: data.email,
    username: data.username,
    displayName: data.displayName,
    password: data.password,
  }

  users.push(user)
  return user
}

export function findUserByUsername(username: string): StoredUser | undefined {
  return users.find((u) => u.username === username)
}

export function findUserById(id: string): StoredUser | undefined {
  return users.find((u) => u.id === id)
}
