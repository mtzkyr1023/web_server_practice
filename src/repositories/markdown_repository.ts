import { promises as fs } from "fs";
import path from "path";

export class MarkdownRepository {
	private vaultPath = "E:/obsidian_workspace/work";
	
	async load(file: string): Promise<string> {
		const fullPath = path.join(this.vaultPath, file);
		console.log(fullPath);
		return await fs.readFile(fullPath, "utf8");
	}

	async listFiles() : Promise<string[]> {
		var fullPath = this.vaultPath;
		return await this.listFilesRecursive(fullPath);
	}


	private async listFilesRecursive(dir: string) : Promise<string[]> {
		var files = await fs.readdir(dir);

		for (const file of files) {
			const fullPath = path.join(dir, file);
			const stats = await fs.stat(fullPath);
			if (stats.isDirectory()) {
				files.concat(await this.listFilesRecursive(fullPath));
			}
		}

		return files;
	}
}