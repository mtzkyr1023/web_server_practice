import { MarkdownRepository } from "../repositories/markdown_repository";

export class WikiService {
	constructor(private repository: MarkdownRepository){
		
	}
	
	async read(path:string) {
		return await this.repository.load(path);
	}

	async search(keyword: string) {
		const files = await this.repository.listFiles();

		for (const file of files) {
			console.log(file);
		}

		return files.find((value) => {
			return value.includes(keyword);
		});
	}
}