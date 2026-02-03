import { InventoryController } from "./controllers/InventoryController";
import { BackpackController } from "./controllers/BackpackController";
import { GuiController } from "./controllers/GuiController";

new GuiController().init();
new InventoryController().init();
new BackpackController().init();
