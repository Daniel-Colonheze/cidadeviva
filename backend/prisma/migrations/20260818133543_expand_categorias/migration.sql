-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "CategoriaProblema" ADD VALUE 'ESTRADA_PAVIMENTACAO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'ENTULHO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'DESCARTE_IRREGULAR';
ALTER TYPE "CategoriaProblema" ADD VALUE 'ARVORE_EM_RISCO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'ESGOTO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'CARRO_ABANDONADO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'PROBLEMA_TRANSITO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'SEMAFORO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'ANIMAL_ABANDONADO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'ANIMAL_SOLTO';
ALTER TYPE "CategoriaProblema" ADD VALUE 'ANIMAL_FERIDO';
