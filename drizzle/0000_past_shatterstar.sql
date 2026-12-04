CREATE TABLE `account` (
	`id` varchar(36) NOT NULL,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` datetime,
	`refresh_token_expires_at` datetime,
	`scope` text,
	`password` text,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `account_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `session` (
	`id` varchar(36) NOT NULL,
	`expires_at` datetime NOT NULL,
	`token` varchar(255) NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`ip_address` text,
	`user_agent` text,
	`user_id` varchar(36) NOT NULL,
	`impersonated_by` text,
	CONSTRAINT `session_id` PRIMARY KEY(`id`),
	CONSTRAINT `session_token_unique` UNIQUE(`token`)
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` varchar(36) NOT NULL,
	`name` varchar(120) NOT NULL,
	`email` varchar(255) NOT NULL,
	`email_verified` boolean NOT NULL DEFAULT false,
	`image` text,
	`role` varchar(20) NOT NULL DEFAULT 'editor',
	`banned` boolean DEFAULT false,
	`ban_reason` text,
	`ban_expires` datetime,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `user_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `verification` (
	`id` varchar(36) NOT NULL,
	`identifier` varchar(255) NOT NULL,
	`value` text NOT NULL,
	`expires_at` datetime NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `verification_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `communities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(80) NOT NULL,
	`name` varchar(120) NOT NULL,
	`tagline` varchar(255) NOT NULL DEFAULT '',
	`hero_media_id` int,
	`intro_html` mediumtext NOT NULL,
	`highlights` json NOT NULL,
	`lat` decimal(9,6),
	`lng` decimal(9,6),
	`zoom` int NOT NULL DEFAULT 13,
	`featured` boolean NOT NULL DEFAULT false,
	`published` boolean NOT NULL DEFAULT false,
	`position` int NOT NULL DEFAULT 0,
	`seo_title` varchar(160),
	`seo_description` varchar(320),
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `communities_id` PRIMARY KEY(`id`),
	CONSTRAINT `communities_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `community_images` (
	`community_id` int NOT NULL,
	`media_id` int NOT NULL,
	`position` int NOT NULL DEFAULT 0,
	CONSTRAINT `community_images_community_id_media_id_pk` PRIMARY KEY(`community_id`,`media_id`)
);
--> statement-breakpoint
CREATE TABLE `listing_agents` (
	`listing_id` int NOT NULL,
	`team_member_id` int NOT NULL,
	`position` int NOT NULL DEFAULT 0,
	CONSTRAINT `listing_agents_listing_id_team_member_id_pk` PRIMARY KEY(`listing_id`,`team_member_id`)
);
--> statement-breakpoint
CREATE TABLE `listing_images` (
	`listing_id` int NOT NULL,
	`media_id` int NOT NULL,
	`position` int NOT NULL DEFAULT 0,
	CONSTRAINT `listing_images_listing_id_media_id_pk` PRIMARY KEY(`listing_id`,`media_id`)
);
--> statement-breakpoint
CREATE TABLE `listings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(120) NOT NULL,
	`title` varchar(200) NOT NULL,
	`status` enum('coming-soon','active','under-contract','sold') NOT NULL,
	`published` boolean NOT NULL DEFAULT false,
	`is_sample` boolean NOT NULL DEFAULT false,
	`featured` boolean NOT NULL DEFAULT false,
	`price` int NOT NULL,
	`street` varchar(200) NOT NULL,
	`city` varchar(120) NOT NULL,
	`state` varchar(2) NOT NULL DEFAULT 'NY',
	`zip` varchar(10) NOT NULL,
	`lat` decimal(9,6),
	`lng` decimal(9,6),
	`type` enum('single-family','multi-family','condo','co-op','townhouse','land','commercial','rental') NOT NULL,
	`beds` int NOT NULL,
	`baths` decimal(3,1) NOT NULL,
	`sqft` int NOT NULL,
	`lot_size` varchar(60),
	`year_built` int,
	`taxes_yearly` int,
	`hoa_monthly` int,
	`description_html` mediumtext NOT NULL,
	`features` json NOT NULL,
	`video_url` varchar(500),
	`tour_url` varchar(500),
	`mls_number` varchar(40),
	`external_url` varchar(500),
	`community_id` int,
	`open_house` varchar(120),
	`listed_at` date NOT NULL,
	`sold_date` date,
	`sold_price` int,
	`seo_title` varchar(160),
	`seo_description` varchar(320),
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `listings_id` PRIMARY KEY(`id`),
	CONSTRAINT `listings_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `media` (
	`id` int AUTO_INCREMENT NOT NULL,
	`path` varchar(255) NOT NULL,
	`url` varchar(255) NOT NULL,
	`original_name` varchar(255) NOT NULL,
	`mime` varchar(60) NOT NULL,
	`size` int NOT NULL,
	`width` int,
	`height` int,
	`alt` varchar(255) NOT NULL DEFAULT '',
	`credit` varchar(255),
	`licence` varchar(80),
	`source_url` varchar(500),
	`is_stand_in` boolean NOT NULL DEFAULT false,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `media_id` PRIMARY KEY(`id`),
	CONSTRAINT `media_path_unique` UNIQUE(`path`)
);
--> statement-breakpoint
CREATE TABLE `pages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(80) NOT NULL,
	`title` varchar(200) NOT NULL,
	`description` varchar(320) NOT NULL,
	`hero_media_id` int,
	`hero_title` varchar(200) NOT NULL,
	`hero_subtitle` varchar(320),
	`hero_search` boolean NOT NULL DEFAULT false,
	`blocks` json NOT NULL,
	`published` boolean NOT NULL DEFAULT false,
	`review_status` enum('pending','approved') NOT NULL DEFAULT 'approved',
	`built_in` boolean NOT NULL DEFAULT false,
	`seo_title` varchar(160),
	`seo_description` varchar(320),
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `pages_id` PRIMARY KEY(`id`),
	CONSTRAINT `pages_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `posts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(160) NOT NULL,
	`title` varchar(200) NOT NULL,
	`category` enum('buyer','seller','homeowner','market') NOT NULL,
	`cover_media_id` int,
	`excerpt` text NOT NULL,
	`body_html` mediumtext NOT NULL,
	`author_id` int,
	`published_at` date NOT NULL,
	`tags` json NOT NULL,
	`published` boolean NOT NULL DEFAULT false,
	`seo_title` varchar(160),
	`seo_description` varchar(320),
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `posts_id` PRIMARY KEY(`id`),
	CONSTRAINT `posts_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `resources` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(200) NOT NULL,
	`description` text NOT NULL,
	`category` enum('seller','buyer','compliance','tools') NOT NULL,
	`media_id` int,
	`url` varchar(500),
	`position` int NOT NULL DEFAULT 0,
	`is_public` boolean NOT NULL DEFAULT true,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `resources_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`key` varchar(40) NOT NULL,
	`value` json NOT NULL,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `settings_key` PRIMARY KEY(`key`)
);
--> statement-breakpoint
CREATE TABLE `team_members` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` varchar(80) NOT NULL,
	`name` varchar(120) NOT NULL,
	`title` varchar(120) NOT NULL,
	`license` varchar(60),
	`phone` varchar(40) NOT NULL,
	`email` varchar(255) NOT NULL,
	`photo_media_id` int,
	`short_bio` text NOT NULL,
	`bio_html` mediumtext NOT NULL,
	`languages` json NOT NULL,
	`social` json NOT NULL,
	`review_url` varchar(500),
	`position` int NOT NULL DEFAULT 0,
	`active` boolean NOT NULL DEFAULT true,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `team_members_id` PRIMARY KEY(`id`),
	CONSTRAINT `team_members_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `testimonials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`client_name` varchar(120) NOT NULL,
	`quote` text NOT NULL,
	`rating` int NOT NULL,
	`source` enum('zillow','google','facebook','direct') NOT NULL,
	`source_url` varchar(500),
	`service_type` enum('bought','sold','bought-and-sold','consulted') NOT NULL,
	`agent_id` int,
	`date` date NOT NULL,
	`featured` boolean NOT NULL DEFAULT false,
	`approved` boolean NOT NULL DEFAULT false,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `testimonials_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vendor_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(120) NOT NULL,
	`position` int NOT NULL DEFAULT 0,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `vendor_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `vendor_categories_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
CREATE TABLE `vendors` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(160) NOT NULL,
	`category_id` int NOT NULL,
	`phone` varchar(40),
	`email` varchar(255),
	`website` varchar(500),
	`address` varchar(255),
	`notes` text,
	`active` boolean NOT NULL DEFAULT true,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_by` varchar(36),
	CONSTRAINT `vendors_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lead_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lead_id` int NOT NULL,
	`user_id` varchar(36),
	`kind` varchar(30) NOT NULL,
	`detail` text NOT NULL,
	`at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `lead_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`type` varchar(30) NOT NULL,
	`name` varchar(160) NOT NULL,
	`email` varchar(255) NOT NULL,
	`phone` varchar(40),
	`message` text,
	`preferred_contact` varchar(20),
	`fields` json NOT NULL,
	`listing_id` int,
	`community_id` int,
	`agent_id` int,
	`source_page` varchar(255),
	`utm_source` varchar(120),
	`utm_medium` varchar(120),
	`utm_campaign` varchar(120),
	`utm_term` varchar(120),
	`utm_content` varchar(120),
	`status` enum('new','contacted','qualified','appointment-set','closed-won','closed-lost','archived') NOT NULL DEFAULT 'new',
	`assigned_to` int,
	`notes_html` text,
	`read_at` datetime,
	`created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `account` ADD CONSTRAINT `account_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `session` ADD CONSTRAINT `session_user_id_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `communities` ADD CONSTRAINT `communities_hero_media_id_media_id_fk` FOREIGN KEY (`hero_media_id`) REFERENCES `media`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `community_images` ADD CONSTRAINT `community_images_community_id_communities_id_fk` FOREIGN KEY (`community_id`) REFERENCES `communities`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `community_images` ADD CONSTRAINT `community_images_media_id_media_id_fk` FOREIGN KEY (`media_id`) REFERENCES `media`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `listing_agents` ADD CONSTRAINT `listing_agents_listing_id_listings_id_fk` FOREIGN KEY (`listing_id`) REFERENCES `listings`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `listing_agents` ADD CONSTRAINT `listing_agents_team_member_id_team_members_id_fk` FOREIGN KEY (`team_member_id`) REFERENCES `team_members`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `listing_images` ADD CONSTRAINT `listing_images_listing_id_listings_id_fk` FOREIGN KEY (`listing_id`) REFERENCES `listings`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `listing_images` ADD CONSTRAINT `listing_images_media_id_media_id_fk` FOREIGN KEY (`media_id`) REFERENCES `media`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `listings` ADD CONSTRAINT `listings_community_id_communities_id_fk` FOREIGN KEY (`community_id`) REFERENCES `communities`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `pages` ADD CONSTRAINT `pages_hero_media_id_media_id_fk` FOREIGN KEY (`hero_media_id`) REFERENCES `media`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `posts` ADD CONSTRAINT `posts_cover_media_id_media_id_fk` FOREIGN KEY (`cover_media_id`) REFERENCES `media`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `posts` ADD CONSTRAINT `posts_author_id_team_members_id_fk` FOREIGN KEY (`author_id`) REFERENCES `team_members`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `resources` ADD CONSTRAINT `resources_media_id_media_id_fk` FOREIGN KEY (`media_id`) REFERENCES `media`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `team_members` ADD CONSTRAINT `team_members_photo_media_id_media_id_fk` FOREIGN KEY (`photo_media_id`) REFERENCES `media`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `testimonials` ADD CONSTRAINT `testimonials_agent_id_team_members_id_fk` FOREIGN KEY (`agent_id`) REFERENCES `team_members`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `vendors` ADD CONSTRAINT `vendors_category_id_vendor_categories_id_fk` FOREIGN KEY (`category_id`) REFERENCES `vendor_categories`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lead_events` ADD CONSTRAINT `lead_events_lead_id_leads_id_fk` FOREIGN KEY (`lead_id`) REFERENCES `leads`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `leads` ADD CONSTRAINT `leads_listing_id_listings_id_fk` FOREIGN KEY (`listing_id`) REFERENCES `listings`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `leads` ADD CONSTRAINT `leads_community_id_communities_id_fk` FOREIGN KEY (`community_id`) REFERENCES `communities`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `leads` ADD CONSTRAINT `leads_agent_id_team_members_id_fk` FOREIGN KEY (`agent_id`) REFERENCES `team_members`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `leads` ADD CONSTRAINT `leads_assigned_to_team_members_id_fk` FOREIGN KEY (`assigned_to`) REFERENCES `team_members`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `account_user_idx` ON `account` (`user_id`);--> statement-breakpoint
CREATE INDEX `session_user_idx` ON `session` (`user_id`);--> statement-breakpoint
CREATE INDEX `listings_published_idx` ON `listings` (`published`,`status`);--> statement-breakpoint
CREATE INDEX `lead_events_lead_idx` ON `lead_events` (`lead_id`);--> statement-breakpoint
CREATE INDEX `leads_status_idx` ON `leads` (`status`,`created_at`);