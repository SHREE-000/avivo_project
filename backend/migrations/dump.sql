
CREATE DATABASE IF NOT EXISTS `avivo_users`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `avivo_users`;

-- Drop table if re-running
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id`                  INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  `first_name`          VARCHAR(80)      NOT NULL,
  `last_name`           VARCHAR(80)      NOT NULL,
  `email`               VARCHAR(255)     NOT NULL,
  `phone`               VARCHAR(30)      DEFAULT NULL,
  `age`                 TINYINT UNSIGNED DEFAULT NULL,
  `gender`              ENUM('male','female','other') DEFAULT NULL,
  `image_url`           VARCHAR(512)     DEFAULT NULL,
  `company_name`        VARCHAR(150)     DEFAULT NULL,
  `company_department`  VARCHAR(100)     DEFAULT NULL,
  `role`                VARCHAR(100)     DEFAULT NULL,
  `address_line`        VARCHAR(255)     DEFAULT NULL,
  `city`                VARCHAR(100)     DEFAULT NULL,
  `state`               VARCHAR(100)     DEFAULT NULL,
  `country`             VARCHAR(100)     DEFAULT NULL,
  `postal_code`         VARCHAR(20)      DEFAULT NULL,
  `created_at`          TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`          TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_email` (`email`),
  KEY `idx_country`  (`country`),
  KEY `idx_company`  (`company_name`),
  KEY `idx_role`     (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample Data
INSERT INTO `users` (`first_name`,`last_name`,`email`,`phone`,`age`,`gender`,`image_url`,`company_name`,`company_department`,`role`,`address_line`,`city`,`state`,`country`,`postal_code`) VALUES
('Emily','Johnson','emily.johnson@x.dummyjson.com','+81 965-431-3024',28,'female','https://dummyjson.com/icon/emilys/128','Dooley, Kozey and Cronin','Support','Support Specialist','626 Main Street','Phoenix','Mississippi','United States','29112'),
('Michael','Williams','michael.williams@x.dummyjson.com','+49 258-627-6644',35,'male','https://dummyjson.com/icon/michaelw/128','Kemmer, Ernser and Crisp','Marketing','Marketing Analyst','385 Fifth Street','Houston','Alabama','United States','38807'),
('Sophia','Brown','sophia.brown@x.dummyjson.com','+81 210-652-2785',42,'female','https://dummyjson.com/icon/sophiab/128','Predovic and Sons','Engineering','Software Engineer','1642 Elm Street','Portland','Oregon','United States','52802'),
('James','Davis','james.davis@x.dummyjson.com','+49 614-958-9364',45,'male','https://dummyjson.com/icon/jamesd/128','Zemlak-Pagac','Finance','Financial Analyst','2470 Maple Avenue','Dallas','Hawaii','United States','68354'),
('Emma','Miller','emma.miller@x.dummyjson.com','+91 759-776-1614',30,'female','https://dummyjson.com/icon/emmaj/128','Dickens, Metz and Gutmann','HR','HR Manager','3329 Oak Street','Seattle','Montana','United States','95680'),
('Olivia','Wilson','olivia.wilson@x.dummyjson.com','+91 822-989-3914',22,'female','https://dummyjson.com/icon/oliviaw/128','Pagac-Lebsack','Engineering','DevOps Engineer','4882 Cedar Avenue','Seattle','Washington','United States','52868'),
('Alexander','Jones','alexander.jones@x.dummyjson.com','+61 258-400-1009',53,'male','https://dummyjson.com/icon/alexanderj/128','Smitham-Prosacco','Sales','Sales Manager','1975 Birch Lane','Los Angeles','California','United States','90001'),
('Ava','Taylor','ava.taylor@x.dummyjson.com','+81 730-804-2892',25,'female','https://dummyjson.com/icon/avat/128','Turner-Romaguera','Design','UX Designer','750 Willow Way','Miami','Florida','United States','30456'),
('Ethan','Martinez','ethan.martinez@x.dummyjson.com','+92 933-608-5081',38,'male','https://dummyjson.com/icon/ethanm/128','O\'Reilly and Sons','Engineering','Backend Developer','188 Pine Road','Chicago','Illinois','United States','60601'),
('Isabella','Anderson','isabella.anderson@x.dummyjson.com','+81 470-661-1540',33,'female','https://dummyjson.com/icon/isabellaa/128','Stamm LLC','Marketing','Content Strategist','975 Maple Drive','Austin','Texas','United States','73301'),
('Liam','Thomas','liam.thomas@x.dummyjson.com','+92 812-455-7373',27,'male','https://dummyjson.com/icon/liamt/128','Jacobson-Smitham','Support','Technical Support','643 Elm Street','Denver','Colorado','United States','80201'),
('Mia','Jackson','mia.jackson@x.dummyjson.com','+49 569-960-5498',29,'female','https://dummyjson.com/icon/miaj/128','Veum-Howe','Finance','Accountant','321 Oak Avenue','Nashville','Tennessee','United States','37201'),
('Noah','White','noah.white@x.dummyjson.com','+61 203-397-3864',31,'male','https://dummyjson.com/icon/noahw/128','Lakin-Eichmann','HR','Recruiter','789 Birch Blvd','Boston','Massachusetts','United States','02101'),
('Charlotte','Harris','charlotte.harris@x.dummyjson.com','+81 803-603-1385',40,'female','https://dummyjson.com/icon/charlotteh/128','Osinski-Denesik','Engineering','QA Engineer','555 Cedar Street','Atlanta','Georgia','United States','30301'),
('Oliver','Clark','oliver.clark@x.dummyjson.com','+49 811-910-0491',48,'male','https://dummyjson.com/icon/oliverc/128','Kulas-Gutkowski','Sales','Account Executive','1023 Walnut Street','Phoenix','Arizona','United States','85001'),
('Amelia','Lewis','amelia.lewis@x.dummyjson.com','+91 970-284-1351',36,'female','https://dummyjson.com/icon/amelial/128','Mosciski and Partners','Design','Product Designer','47 Spruce Court','San Diego','California','United States','92101'),
('Elijah','Robinson','elijah.robinson@x.dummyjson.com','+92 505-898-1960',23,'male','https://dummyjson.com/icon/elijahr/128','Hegmann-Stamm','Engineering','Mobile Developer','800 Aspen Drive','Las Vegas','Nevada','United States','89101'),
('Harper','Walker','harper.walker@x.dummyjson.com','+61 348-758-8738',26,'female','https://dummyjson.com/icon/harperw/128','Will-Deckow','Marketing','SEO Specialist','222 Poplar Lane','Portland','Oregon','United States','97201'),
('Benjamin','Hall','benjamin.hall@x.dummyjson.com','+49 171-659-4842',55,'male','https://dummyjson.com/icon/benjaminh/128','Leannon-Beatty','Finance','CFO','9 Redwood Place','New York','New York','United States','10001'),
('Evelyn','Young','evelyn.young@x.dummyjson.com','+81 515-109-1639',44,'female','https://dummyjson.com/icon/evelyny/128','Batz Group','Support','Customer Success Manager','3412 Chestnut Ave','San Jose','California','United States','95101'),
('Lucas','Allen','lucas.allen@x.dummyjson.com','+92 670-887-0777',32,'male','https://dummyjson.com/icon/lucasa/128','Trantow-Gleichner','Engineering','Data Engineer','76 Magnolia Drive','Philadelphia','Pennsylvania','United States','19101'),
('Chloe','Scott','chloe.scott@x.dummyjson.com','+61 183-592-8097',24,'female','https://dummyjson.com/icon/chloes/128','Robel Inc','HR','HR Coordinator','550 Sequoia Trail','Charlotte','North Carolina','United States','28201'),
('Mason','Green','mason.green@x.dummyjson.com','+49 293-804-0827',37,'male','https://dummyjson.com/icon/masong/128','Mertz-Gleason','Sales','Business Development Rep','8 Cypress Lane','Indianapolis','Indiana','United States','46201'),
('Lily','Adams','lily.adams@x.dummyjson.com','+91 937-187-3567',21,'female','https://dummyjson.com/icon/lilya/128','Krajcik-Krajcik','Design','Graphic Designer','990 Juniper Road','Columbus','Ohio','United States','43201'),
('Logan','Nelson','logan.nelson@x.dummyjson.com','+81 603-442-6673',50,'male','https://dummyjson.com/icon/logann/128','Mueller-Renner','Engineering','CTO','23 Hazel Court','San Antonio','Texas','United States','78201'),
('Zoe','Carter','zoe.carter@x.dummyjson.com','+92 447-835-4889',34,'female','https://dummyjson.com/icon/zoec/128','Vandervort-Hand','Marketing','Brand Manager','67 Dogwood Street','Jacksonville','Florida','United States','32201'),
('Jackson','Mitchell','jackson.mitchell@x.dummyjson.com','+61 800-660-8058',39,'male','https://dummyjson.com/icon/jacksonm/128','Schaden-Hirthe','Finance','Financial Controller','101 Willow Street','Austin','Texas','United States','73344'),
('Aria','Perez','aria.perez@x.dummyjson.com','+49 744-219-6612',20,'female','https://dummyjson.com/icon/ariap/128','Beatty-Tremblay','Engineering','Junior Developer','234 Cedar Ridge','San Francisco','California','United States','94101'),
('Aiden','Roberts','aiden.roberts@x.dummyjson.com','+91 827-345-6754',43,'male','https://dummyjson.com/icon/aidenr/128','Howe-Hessel','Support','IT Support Manager','456 Spruce Blvd','Minneapolis','Minnesota','United States','55401'),
('Scarlett','Turner','scarlett.turner@x.dummyjson.com','+81 956-673-2089',31,'female','https://dummyjson.com/icon/scarlettt/128','Brekke-Ratke','Design','Creative Director','789 Maple Court','Detroit','Michigan','United States','48201');
