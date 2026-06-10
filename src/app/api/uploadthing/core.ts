import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";

const f = createUploadthing();

export const fileRouter = {
  workspaceFiles: f({
    image: { maxFileSize: "4MB", maxFileCount: 5 },
    pdf: { maxFileSize: "8MB", maxFileCount: 3 },
    text: { maxFileSize: "2MB", maxFileCount: 5 },
  })
    .middleware(async () => {
      const { user, organization } = await requireWorkspace();
      if (!user.id) throw new UploadThingError("Unauthorized");
      return { userId: user.id, organizationId: organization.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      await db.upload.create({
        data: {
          key: file.key,
          name: file.name,
          url: file.ufsUrl,
          size: file.size,
          contentType: file.type,
          userId: metadata.userId,
          organizationId: metadata.organizationId,
        },
      });
      return { uploadedBy: metadata.userId, url: file.ufsUrl };
    }),
} satisfies FileRouter;

export type AppFileRouter = typeof fileRouter;
