import { prisma } from "#src/lib/prisma.js";
import { env } from "#src/lib/env.js";
import { hashToken } from "#src/utils/hash.js";

export const createRefreshToken = async (userId: string, rawToken: string) => {
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + env.REFRESH_TOKEN_MAX_AGE_MS);

  return prisma.refreshToken.create({
    data: {
      tokenHash,
      userId,
      expiresAt,
    },
  });
};

export const findValidRefreshToken = async (rawToken: string) => {
  const tokenHash = hashToken(rawToken);

  const token = await prisma.refreshToken.findUnique({
    where: { tokenHash },
  });

  if (!token) return null;
  if (token.revokedAt) return null;
  if (token.expiresAt < new Date()) return null;

  return token;
};

export const revokeRefreshToken = async (rawToken: string) => {
  const tokenHash = hashToken(rawToken);

  await prisma.refreshToken.update({
    where: { tokenHash },
    data: { revokedAt: new Date() },
  });
};

export const revokeAllUserTokens = async (userId: string) => {
  await prisma.refreshToken.updateMany({
    where: {
      userId,
      revokedAt: null,
    },
    data: { revokedAt: new Date() },
  });
};
