import express from 'express';
import{
    listarFuncionarios,
    inserirFuncionarios,
    atualizarFuncionarios,
    excluirFuncionarios
} from '../controllers/funcionarioController.js';

const router = express.Router();

router.get('/', listarFuncionarios);
router.post('/', inserirFuncionarios);
router.put('/:id', atualizarFuncionarios);
router.delete('/:id', excluirFuncionarios);

export default router;