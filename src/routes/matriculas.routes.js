const service = new MatriculasService(
    new MatriculasRepositoryPrisma(),
    new AlunosRepositoryPrisma(),
    new TurmasRepositoryPrisma()
);