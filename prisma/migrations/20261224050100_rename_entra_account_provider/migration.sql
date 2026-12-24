-- NextAuth stored Microsoft Entra ID accounts as 'microsoft-entra-id', and the
-- move to Better Auth kept that value although the provider ID is now
-- 'microsoft'. Without a matching account those users cannot sign in.
-- An account that was already linked again under the new ID stays as it is.
UPDATE "accounts" AS legacy
SET "provider_id" = 'microsoft'
WHERE legacy."provider_id" = 'microsoft-entra-id'
  AND NOT EXISTS (
    SELECT 1 FROM "accounts" AS linked
    WHERE linked."provider_id" = 'microsoft'
      AND linked."account_id" = legacy."account_id"
  );
