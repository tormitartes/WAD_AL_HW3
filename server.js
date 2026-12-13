import express from 'express'
import pool from './database.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json())
app.use(cookieParser())

const jwtSecret = process.env.JWT_SECRET

if (!jwtSecret) {
    throw new Error('JWT_SECRET is missing from .env')
}

const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
}

function startSession(res, userId) {
    const token = jwt.sign({ userId }, jwtSecret, { expiresIn: '1h' })
    res.cookie('jwt', token, { ...cookieOptions, maxAge: 60 * 60 * 1000 })
    return token
}

function requireAuth(req, res, next) {
    const token = req.cookies.jwt

    if (!token) {
        return res.status(401).json({ error: 'Login required' })
    }

    try {
        const payload = jwt.verify(token, jwtSecret, { algorithms: ['HS256'] })
        req.userId = payload.userId
    } catch {
        return res.status(401).json({ error: 'Invalid or expired session' })
    }

    next()
}

app.get('/api/session', requireAuth, (req, res) => {
    res.json({ userId: req.userId })
})

app.use('/api/posts', requireAuth)

app.get('/api/posts', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, body, created_at FROM posts ORDER BY id DESC'
        )

        res.json(result.rows)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not load posts' })
    }
})

app.get('/api/posts/:id', async (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(400).json({ error: 'Invalid post ID' })
    }

    try {
        const result = await pool.query(
            'SELECT id, body, created_at FROM posts WHERE id = $1',
            [id]
        )
        const post = result.rows[0]

        if (!post) {
            return res.status(404).json({ error: 'Post not found' })
        }

        res.json(post)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not load post' })
    }
})

app.post('/api/posts', async (req, res) => {
    const body = req.body?.body

    if (typeof body !== 'string' || body.trim() === '') {
        return res.status(400).json({ error: 'Post body is required' })
    }

    try {
        const result = await pool.query(
            'INSERT INTO posts (body) VALUES ($1) RETURNING id, body, created_at',
            [body.trim()]
        )

        res.status(201).json(result.rows[0])
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not create post' })
    }
})

app.put('/api/posts/:id', async (req, res) => {
    const id = Number(req.params.id)
    const body = req.body?.body

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(400).json({ error: 'Invalid post ID' })
    }

    if (typeof body !== 'string' || body.trim() === '') {
        return res.status(400).json({ error: 'Post body is required' })
    }

    try {
        const result = await pool.query(
            `UPDATE posts SET body = $1 WHERE id = $2
       RETURNING id, body, created_at`,
            [body.trim(), id]
        )
        const post = result.rows[0]

        if (!post) {
            return res.status(404).json({ error: 'Post not found' })
        }

        res.json(post)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not update post' })
    }
})

app.delete('/api/posts/:id', async (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(400).json({ error: 'Invalid post ID' })
    }

    try {
        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1 RETURNING id',
            [id]
        )
        const deletedPost = result.rows[0]

        if (!deletedPost) {
            return res.status(404).json({ error: 'Post not found' })
        }

        res.json(deletedPost)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not delete post' })
    }
})

app.delete('/api/posts', async (req, res) => {
    try {
        const result = await pool.query('DELETE FROM posts')

        res.json({ deletedCount: result.rowCount })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not delete posts' })
    }
})

app.post('/api/signup', async (req, res) => {
    const { email, password } = req.body ?? {}

    if (typeof email !== 'string') {
        return res.status(400).json({ error: 'Email is required' })
    }

    const normalizedEmail = email.trim().toLowerCase()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        return res.status(400).json({ error: 'Invalid email address' })
    }

    if (
        typeof password !== 'string' ||
        password.length < 8 ||
        Buffer.byteLength(password, 'utf8') > 72
    ) {
        return res.status(400).json({
            error: 'Password must be at least 8 characters and at most 72 bytes',
        })
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10)
        const result = await pool.query(
            `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       ON CONFLICT (email) DO NOTHING
       RETURNING id, email`,
            [normalizedEmail, passwordHash]
        )

        const user = result.rows[0]

        if (!user) {
            return res.status(409).json({ error: 'Email is already registered' })
        }

        const token = startSession(res, user.id)

        res.status(201).json({ ...user, token })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not create account' })
    }
})

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body ?? {}

    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(400).json({ error: 'Email and password are required' })
    }

    if (Buffer.byteLength(password, 'utf8') > 72) {
        return res.status(401).json({ error: 'Invalid email or password' })
    }

    try {
        const result = await pool.query(
            'SELECT id, email, password_hash FROM users WHERE email = $1',
            [email.trim().toLowerCase()]
        )
        const user = result.rows[0]

        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({ error: 'Invalid email or password' })
        }

        const token = startSession(res, user.id)

        res.json({ id: user.id, email: user.email, token })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Could not log in' })
    }
})

app.post('/api/logout', (req, res) => {
    res.clearCookie('jwt', cookieOptions)
    res.json({ message: 'Logged out' })
})

await pool.query(`
  CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`)

await pool.query(`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
  )
`)

app.listen(3000, () => {
    console.log('Server address: http://localhost:3000')
})