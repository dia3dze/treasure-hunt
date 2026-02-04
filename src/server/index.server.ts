import { TerrainService } from "./services/TerrainService";
import { InventoryService } from "./services/InventoryService";
import { TeleportService } from "./services/TeleportService";
import { CurrencyService } from "./services/CurrencyService";

const terrainService = new TerrainService();
terrainService.init();
const inventoryService = new InventoryService();
inventoryService.init();
const teleportService = new TeleportService();
teleportService.init();
const currencyService = new CurrencyService();
currencyService.init();
