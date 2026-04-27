CREATE TABLE `changelog_drafts` (
  `id` text PRIMARY KEY NOT NULL,
  `created_at` integer NOT NULL,
  `updated_at` integer NOT NULL,
  `user_id` text NOT NULL,
  `repo_url` text,
  `source_pr_urls` text NOT NULL,
  `additional_context` text,
  `audience` text NOT NULL,
  `tone` text,
  `title` text NOT NULL,
  `summary` text,
  `generated_markdown` text NOT NULL,
  `status` text NOT NULL,
  `published_at` integer
);

CREATE INDEX `changelog_drafts_user_id_idx` ON `changelog_drafts` (`user_id`);
CREATE INDEX `changelog_drafts_user_created_at_idx` ON `changelog_drafts` (`user_id`, `created_at`);
