import {Router} from "express";

import { AlunosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { AlunosService } from "../services/cursos.service.js";
import { CursosController } from "../controllers/cursos.controller.js";

import {validarCurso} from "../middlewares/validacao.middleware.js";


const respository = new AlunosRepositoryPrisma();
const service = new AlunosService(respository);
const controller = new CursosController(service);

const router = Router(); //um mini-app só de rotas

router.get("/", controller.listarCursos);
router.get("/:id", controller.buscarCursoPorId);
router.post("/", validarCurso, controller.criarCurso);
router.put("/:id", validarCurso, controller.atualizarCurso);

export { router as cursosRouter }; 