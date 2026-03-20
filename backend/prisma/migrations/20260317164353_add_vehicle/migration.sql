-- CreateTable
CREATE TABLE "vehicles" (
    "id" TEXT NOT NULL,
    "driverUserId" TEXT NOT NULL,
    "plateNumber" TEXT NOT NULL,
    "truckType" TEXT NOT NULL,
    "capacity" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "vehicles_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "vehicles" ADD CONSTRAINT "vehicles_driverUserId_fkey" FOREIGN KEY ("driverUserId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
