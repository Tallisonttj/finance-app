import type { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { uploadPhoto } from "./uploadPhoto.js"; 

export function handlePhotoUpload(
  req: Request,
  res: Response,
  next: NextFunction
) {
  uploadPhoto.single("photoFile")(req, res, (err: unknown) => {
    if (err instanceof MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res
          .status(413)
          .json({ error: "A foto excede o limite de 3 MB." });
      }

      return res
        .status(400)
        .json({ error: `Erro no upload da foto: ${err.message}` });
    }

    if (err instanceof Error) {
      return res.status(400).json({ error: err.message });
    }

    if (err) {
      return res
        .status(400)
        .json({ error: "Falha inesperada no upload da foto." });
    }

    next();
  });
}