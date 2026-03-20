-- CreateTable
CREATE TABLE "freights" (
    "id" TEXT NOT NULL,
    "shipperUserId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "originCity" TEXT NOT NULL,
    "destinationCity" TEXT NOT NULL,
    "bodyType" TEXT NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,
    "price" DOUBLE PRECISION,
    "paymentType" TEXT NOT NULL,
    "loadDate" TIMESTAMP(3) NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "freights_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "freights" ADD CONSTRAINT "freights_shipperUserId_fkey" FOREIGN KEY ("shipperUserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
