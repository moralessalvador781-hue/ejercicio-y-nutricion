ALTER TABLE `memberships` ADD COLUMN `payment_amount` integer;
--> statement-breakpoint
ALTER TABLE `access_codes` ADD COLUMN `payment_amount` integer;
--> statement-breakpoint
ALTER TABLE `access_codes` ADD COLUMN `ingreso_code_hash` text DEFAULT '' NOT NULL;
--> statement-breakpoint
ALTER TABLE `access_codes` ADD COLUMN `ingreso_code_expires_at` integer;
--> statement-breakpoint
ALTER TABLE `access_codes` ADD COLUMN `ingreso_code_attempts` integer DEFAULT 0 NOT NULL;
--> statement-breakpoint
ALTER TABLE `access_codes` ADD COLUMN `ingreso_code_sent_at` integer;
--> statement-breakpoint
ALTER TABLE `access_codes` ADD COLUMN `ingreso_verified` integer DEFAULT 0 NOT NULL;
