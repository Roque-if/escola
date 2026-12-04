export class MatriculasController {
    constructor(service) {
        this.service = service;
        this.criarMatricula = this.criarMatricula.bind(this);
        this.lancarNota = this.lancarNota.bind(this);
    }

    async criarMatricula(req, res) {
        res.status(201).json(await this.service.criar(req.body));
    }

    async lancarNota(req, res) {
        const id = Number(req.params.id);
        res.json(await this.service.lancarNota(id, req.body));
    }
}