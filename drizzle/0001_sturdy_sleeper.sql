CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientType` varchar(50) NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20) NOT NULL,
	`address` text NOT NULL,
	`preferredDate` timestamp,
	`preferredTime` varchar(10),
	`notes` text,
	`status` enum('new','contacted','scheduled','completed','rejected') NOT NULL DEFAULT 'new',
	`source` varchar(50) NOT NULL DEFAULT 'landing_page',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `quotes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`leadId` int NOT NULL,
	`departmentType` varchar(50) NOT NULL,
	`serviceType` varchar(50) NOT NULL,
	`includePhotos` int NOT NULL DEFAULT 0,
	`includeStaging` int NOT NULL DEFAULT 0,
	`basePrice` int NOT NULL,
	`totalPrice` int NOT NULL,
	`currency` varchar(3) NOT NULL DEFAULT 'CLP',
	`expiresAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `quotes_id` PRIMARY KEY(`id`)
);
