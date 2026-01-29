import { TerrainService } from "./services/TerrainService";
import { InventoryService } from "./services/InventoryService";

const terrainService = new TerrainService();
terrainService.init();
const inventoryService = new InventoryService();
inventoryService.init();
