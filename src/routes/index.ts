import express from 'express';
import { createContact, deleteContact, getContacts } from '../services/contact';

const router = express.Router();

router.post('/contato', async (req, res) => {
    const { name } = req.body;

    if (!name || name.length < 2) {
        return res.json({ error: 'Nome Precisa ter pelo menos dois caracteres' });
    }

    await createContact(name);

    res.status(201).json({ contato: name });
}); 

router.get('/contatos', async (req, res) => {
    let list: string[] = await getContacts();

    res.json({ contatos: list });
});

router.delete('/contato', async (req, res) => {
    const { name } = req.query;

    if (!name || typeof name !== 'string') {
        return res.json({ error: 'Precisa mandar um nome para excluir' }); 
    }

    await deleteContact(name);

    res.json({ contato: name });
});
    
export default router;
