
export class AlunosController {
    constructor(service) {
        this.service = service;
        this.atualizarAluno = this.atualizarAluno.bind(this);
        this.listarAlunos = this.listarAlunos.bind(this);
        this.criarAluno = this.criarAluno.bind(this);
        this.buscarAlunoPorId = this.buscarAlunoPorId.bind(this);
    }

    async listarAlunos(req, res) {
        res.json(await this.service.listarTodos());
    }

    async buscarAlunoPorId(req, res) {
        const id = Number(req.params.id);
        res.json(await this.service.buscarPorId(id));
    }


     async criarAluno(req, res) {
        const dados = req.body;
        const novo = await this.service.criar(dados);
        res.status(201).json(novo);
    }
}