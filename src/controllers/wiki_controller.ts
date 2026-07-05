import { WikiService } from "../services/wiki_service";

export class WikiController {
	private service = new  WikiService();
	
	async read(path:string) {
		return await this.service.read(path);
	}

	async search(keyword:string) {
		return await this.service.search(keyword);
	}
}