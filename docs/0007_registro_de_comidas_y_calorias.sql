CREATE TABLE `food_logs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`account_id` integer NOT NULL,
	`date` text NOT NULL,
	`detail` text NOT NULL,
	`calories` integer NOT NULL,
	`protein_g` integer,
	`carbs_g` integer,
	`fat_g` integer,
	`source` text DEFAULT 'foto' NOT NULL,
	`created_at` integer NOT NULL
);
