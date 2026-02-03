import { TerrainService } from "./services/TerrainService";
import { InventoryService } from "./services/InventoryService";
import { TeleportService } from "./services/TeleportService";

const terrainService = new TerrainService();
terrainService.init();
const inventoryService = new InventoryService();
inventoryService.init();
const teleportService = new TeleportService();
teleportService.init();
