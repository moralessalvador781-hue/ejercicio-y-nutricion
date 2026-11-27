CREATE TABLE `access_codes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`email` text NOT NULL,
	`code_hash` text DEFAULT '' NOT NULL,
	`code_expires_at` integer,
	`code_attempts` integer DEFAULT 0 NOT NULL,
	`code_sent_at` integer,
	`guest_token` text DEFAULT '' NOT NULL,
	`trial_started_at` integer,
	`trial_ends_at` integer,
	`payment_status` text DEFAULT '' NOT NULL,
	`payment_method` text DEFAULT '' NOT NULL,
	`payment_reference` text DEFAULT '' NOT NULL,
	`payer_name` text DEFAULT '' NOT NULL,
	`payment_detail` text DEFAULT '' NOT NULL,
	`payment_reported_at` integer,
	`active_until` integer,
	`pay_code_hash` text DEFAULT '' NOT NULL,
	`pay_code_expires_at` integer,
	`pay_code_attempts` integer DEFAULT 0 NOT NULL,
	`pay_code_sent_at` integer,
	`free_forever` integer DEFAULT 0 NOT NULL,
	`account_id` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `access_codes_email_unique` ON `access_codes` (`email`);
