-- CreateTable
CREATE TABLE "product" (
    "product_id" TEXT NOT NULL,
    "product_title" TEXT NOT NULL,
    "product_description" TEXT NOT NULL,
    "product_price" TEXT NOT NULL,
    "product_discountpercentage" TEXT NOT NULL,
    "product_rating" TEXT NOT NULL,
    "product_brand" TEXT[],
    "product_tumbnail" TEXT NOT NULL,
    "product_tags" TEXT[],
    "product_images" TEXT[],

    CONSTRAINT "product_pkey" PRIMARY KEY ("product_id")
);
