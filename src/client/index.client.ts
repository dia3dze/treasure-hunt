import { InventoryController } from "./controllers/InventoryController";
import { Net } from "../shared/Modules/packages/Net";

const inventoryController = new InventoryController();
inventoryController.init();

Net.onClientEvent("NotifyFail", (message) => {
    print(message);
});
