import { TerrainService } from "./services/TerrainService";
import { ToolService } from "./services/ToolService";

const terrainService = new TerrainService();
const toolService = new ToolService();

terrainService.init();
toolService.init();
