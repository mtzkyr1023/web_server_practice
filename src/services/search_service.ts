import { MarkdownRepository } from "../repositories/markdown_repository";

export class SearchService {
    constructor(private repository: MarkdownRepository){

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