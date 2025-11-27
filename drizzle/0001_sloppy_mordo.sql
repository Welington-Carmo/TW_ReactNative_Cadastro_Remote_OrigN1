CREATE TABLE `Produtos` (
	`Id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`ClienteId` integer NOT NULL,
	`Nome` text NOT NULL,
	`DataCadastro` text NOT NULL
);
