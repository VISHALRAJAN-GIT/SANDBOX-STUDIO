CREATE TABLE `audit_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`kind` enum('seo','automation') NOT NULL,
	`name` varchar(160),
	`email` varchar(320) NOT NULL,
	`phone` varchar(40) NOT NULL,
	`websiteUrl` varchar(500),
	`location` varchar(200),
	`keywords` text,
	`tools` text,
	`challenges` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `audit_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `estimator_requests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(160) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(40),
	`projectType` varchar(80) NOT NULL,
	`pages` varchar(80) NOT NULL,
	`features` text,
	`integrations` text,
	`designLevel` varchar(80) NOT NULL,
	`timeline` varchar(80) NOT NULL,
	`budget` varchar(80),
	`estimateLow` int NOT NULL,
	`estimateHigh` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `estimator_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `inquiries` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(160) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(40) NOT NULL,
	`business` varchar(200),
	`projectType` varchar(80) NOT NULL,
	`budget` varchar(80),
	`timeline` varchar(80),
	`description` text NOT NULL,
	`source` varchar(40) NOT NULL DEFAULT 'contact',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `inquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `newsletter_subscribers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `newsletter_subscribers_id` PRIMARY KEY(`id`),
	CONSTRAINT `newsletter_subscribers_email_unique` UNIQUE(`email`)
);
