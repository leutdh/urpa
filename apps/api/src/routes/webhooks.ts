import { Router } from 'express'
import { Webhook } from 'svix'
import { db } from '../db'
import { usuarios } from '../db/schema'

const router = Router()

router.post('/clerk', async (req, res) => {
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

    if (!WEBHOOK_SECRET) {
        res.status(500).json({ error: 'Webhook secret no configurado' })
        return
    }

    const svix_id = req.headers['svix-id'] as string
    const svix_timestamp = req.headers['svix-timestamp'] as string
    const svix_signature = req.headers['svix-signature'] as string

    if (!svix_id || !svix_timestamp || !svix_signature) {
        res.status(400).json({ error: 'Headers de svix faltantes' })
        return
    }

    const wh = new Webhook(WEBHOOK_SECRET)
    let payload: any

    try {
        payload = wh.verify(req.body, {
            'svix-id': svix_id,
            'svix-timestamp': svix_timestamp,
            'svix-signature': svix_signature,
        })
    } catch (error) {
        console.error('Error verificando webhook:', error)
        res.status(400).json({ error: 'Webhook inválido' })
        return
    }

    const { type, data } = payload

    if (type === 'user.created') {
        const email = data.email_addresses[0]?.email_address
        const nombre = `${data.first_name ?? ''} ${data.last_name ?? ''}`.trim()

        await db.insert(usuarios).values({
            clerkId: data.id,
            nombre: nombre || 'Sin nombre',
            email,
            fotoUrl: data.image_url ?? null,
        })

        console.log('Usuario creado:', email)
    }

    if (type === 'user.deleted') {
        console.log('Usuario eliminado:', data.id)
    }

    res.json({ received: true })
})

export default router