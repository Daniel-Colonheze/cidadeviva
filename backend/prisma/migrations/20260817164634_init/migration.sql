-- CreateEnum
CREATE TYPE "CategoriaProblema" AS ENUM ('BURACO', 'ILUMINACAO', 'LIXO', 'BUEIRO', 'CALCADA_DANIFICADA', 'SINALIZACAO', 'ARVORE_CAIDA', 'VAZAMENTO_AGUA', 'OUTRO');

-- CreateEnum
CREATE TYPE "StatusProblema" AS ENUM ('ABERTO', 'EM_ANALISE', 'EM_EXECUCAO', 'RESOLVIDO');

-- CreateTable
CREATE TABLE "Problema" (
    "id" SERIAL NOT NULL,
    "categoria" "CategoriaProblema" NOT NULL,
    "descricao" TEXT NOT NULL,
    "fotoUrl" TEXT NOT NULL,
    "fotoResolucaoUrl" TEXT,
    "status" "StatusProblema" NOT NULL DEFAULT 'ABERTO',
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Problema_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Admin_email_key" ON "Admin"("email");
