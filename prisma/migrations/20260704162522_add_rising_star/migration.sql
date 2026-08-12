-- CreateTable
CREATE TABLE "RisingStar" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "program" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RisingStar_pkey" PRIMARY KEY ("id")
);
