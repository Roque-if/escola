import {Router} from "express";

import { AlunosRepositoryPrisma as AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { AlunosService as AlunosService } from "../services/alunos.service.js";
import { AlunosController as AlunosController } from "../controllers/alunos.controller.js";

import {validarAluno} from "../middlewares/validacao.middleware.js";


const respository = new AlunosRepositoryPrisma();
const service = new AlunosService(respository);
const controller = new AlunosController(service);

const router = Router(); //um mini-app só de rotas

router.get("/", controller.listarAlunos);
router.get("/:id", controller.buscarAlunoPorId);
router.post("/", validarAluno, controller.criarAluno);

export { router as alunosRouter }; 