-- CreateEnum
CREATE TYPE "role" AS ENUM ('USER', 'ADMIN');

-- CreateEnum
CREATE TYPE "source_type" AS ENUM ('BLOG', 'YOUTUBE', 'NEWSLETTER', 'AGGREGATOR');

-- CreateEnum
CREATE TYPE "content_type" AS ENUM ('ARTICLE', 'VIDEO', 'NEWSLETTER_ISSUE');

-- CreateEnum
CREATE TYPE "language" AS ENUM ('FR', 'EN');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "role" NOT NULL DEFAULT 'USER',
    "watch_duration_minutes" INTEGER,
    "onboarding_completed" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "themes" (
    "id" SERIAL NOT NULL,
    "label" TEXT NOT NULL,
    "default_position" INTEGER NOT NULL,

    CONSTRAINT "themes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sources" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "feed_url" TEXT NOT NULL,
    "type" "source_type" NOT NULL,
    "language" "language" NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "theme_id" INTEGER NOT NULL,

    CONSTRAINT "sources_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "contents" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "description" TEXT,
    "type" "content_type" NOT NULL,
    "published_at" TIMESTAMPTZ(3),
    "collected_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "source_id" INTEGER NOT NULL,

    CONSTRAINT "contents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "digests" (
    "id" SERIAL NOT NULL,
    "date" DATE NOT NULL,
    "validated_at" TIMESTAMPTZ(3),
    "user_id" INTEGER NOT NULL,
    "theme_id" INTEGER NOT NULL,

    CONSTRAINT "digests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rotations" (
    "user_id" INTEGER NOT NULL,
    "theme_id" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "rotations_pkey" PRIMARY KEY ("user_id","theme_id")
);

-- CreateTable
CREATE TABLE "digest_contents" (
    "digest_id" INTEGER NOT NULL,
    "content_id" INTEGER NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "digest_contents_pkey" PRIMARY KEY ("digest_id","content_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "themes_label_key" ON "themes"("label");

-- CreateIndex
CREATE UNIQUE INDEX "themes_default_position_key" ON "themes"("default_position");

-- CreateIndex
CREATE UNIQUE INDEX "sources_feed_url_key" ON "sources"("feed_url");

-- CreateIndex
CREATE INDEX "sources_theme_id_idx" ON "sources"("theme_id");

-- CreateIndex
CREATE UNIQUE INDEX "contents_url_key" ON "contents"("url");

-- CreateIndex
CREATE INDEX "contents_source_id_published_at_idx" ON "contents"("source_id", "published_at");

-- CreateIndex
CREATE INDEX "digests_theme_id_idx" ON "digests"("theme_id");

-- CreateIndex
CREATE UNIQUE INDEX "digests_user_id_date_key" ON "digests"("user_id", "date");

-- CreateIndex
CREATE INDEX "rotations_theme_id_idx" ON "rotations"("theme_id");

-- CreateIndex
CREATE UNIQUE INDEX "rotations_user_id_position_key" ON "rotations"("user_id", "position");

-- CreateIndex
CREATE INDEX "digest_contents_content_id_idx" ON "digest_contents"("content_id");

-- CreateIndex
CREATE UNIQUE INDEX "digest_contents_digest_id_position_key" ON "digest_contents"("digest_id", "position");

-- AddForeignKey
ALTER TABLE "sources" ADD CONSTRAINT "sources_theme_id_fkey" FOREIGN KEY ("theme_id") REFERENCES "themes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "contents" ADD CONSTRAINT "contents_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digests" ADD CONSTRAINT "digests_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digests" ADD CONSTRAINT "digests_theme_id_fkey" FOREIGN KEY ("theme_id") REFERENCES "themes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rotations" ADD CONSTRAINT "rotations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rotations" ADD CONSTRAINT "rotations_theme_id_fkey" FOREIGN KEY ("theme_id") REFERENCES "themes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digest_contents" ADD CONSTRAINT "digest_contents_digest_id_fkey" FOREIGN KEY ("digest_id") REFERENCES "digests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digest_contents" ADD CONSTRAINT "digest_contents_content_id_fkey" FOREIGN KEY ("content_id") REFERENCES "contents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
