-- CreateTable
CREATE TABLE "BNVL_CATEGORY_TB" (
    "category_id" UUID NOT NULL,
    "category" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BNVL_CATEGORY_TB_pkey" PRIMARY KEY ("category_id")
);

-- CreateTable
CREATE TABLE "BNVL_CONTENT_TB" (
    "content_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "category_id" UUID NOT NULL,
    "category" VARCHAR(255) NOT NULL,
    "subject" VARCHAR(255) NOT NULL,
    "chapter" VARCHAR(255) NOT NULL,
    "topic" VARCHAR(255) NOT NULL,
    "content" TEXT NOT NULL,
    "file_path" VARCHAR(255) NOT NULL,
    "chapter_number" INTEGER NOT NULL,
    "topic_number" INTEGER NOT NULL,

    CONSTRAINT "BNVL_CONTENT_TB_pkey" PRIMARY KEY ("content_id")
);

-- CreateTable
CREATE TABLE "BNVL_ORIGIN_MATERIAL_TB" (
    "origin_material_id" UUID NOT NULL,
    "category_id" UUID NOT NULL,
    "file_path" VARCHAR(255) NOT NULL,
    "file_type" VARCHAR(100) NOT NULL,
    "content_id" UUID NOT NULL,
    "material_title" VARCHAR(255) NOT NULL,
    "topic_name" VARCHAR(255) NOT NULL,
    "access_level" VARCHAR(100) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BNVL_ORIGIN_MATERIAL_TB_pkey" PRIMARY KEY ("origin_material_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BNVL_CATEGORY_TB_category_key" ON "BNVL_CATEGORY_TB"("category");

-- CreateIndex
CREATE UNIQUE INDEX "BNVL_CONTENT_TB_category_subject_chapter_topic_key" ON "BNVL_CONTENT_TB"("category", "subject", "chapter", "topic");

-- CreateIndex
CREATE UNIQUE INDEX "BNVL_CONTENT_TB_subject_chapter_number_topic_number_key" ON "BNVL_CONTENT_TB"("subject", "chapter_number", "topic_number");

-- CreateIndex
CREATE UNIQUE INDEX "BNVL_ORIGIN_MATERIAL_TB_content_id_file_path_key" ON "BNVL_ORIGIN_MATERIAL_TB"("content_id", "file_path");

-- AddForeignKey
ALTER TABLE "BNVL_CONTENT_TB" ADD CONSTRAINT "BNVL_CONTENT_TB_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "BNVL_CATEGORY_TB"("category_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BNVL_ORIGIN_MATERIAL_TB" ADD CONSTRAINT "BNVL_ORIGIN_MATERIAL_TB_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "BNVL_CATEGORY_TB"("category_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BNVL_ORIGIN_MATERIAL_TB" ADD CONSTRAINT "BNVL_ORIGIN_MATERIAL_TB_content_id_fkey" FOREIGN KEY ("content_id") REFERENCES "BNVL_CONTENT_TB"("content_id") ON DELETE CASCADE ON UPDATE CASCADE;
