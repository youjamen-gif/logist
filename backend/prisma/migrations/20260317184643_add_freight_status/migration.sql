-- CreateEnum
CREATE TYPE "FreightStatus" AS ENUM ('open', 'assigned', 'completed');

-- AlterTable
ALTER TABLE "freights" ADD COLUMN     "status" "FreightStatus" NOT NULL DEFAULT 'open';
