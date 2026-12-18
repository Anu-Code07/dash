import type { ComponentType } from "react";
import type { SceneKey } from "@/lib/photos";
import { BaristaScene } from "./BaristaScene";
import { ChefScene } from "./ChefScene";
import { CounterScene } from "./CounterScene";
import { DeliveryScene } from "./DeliveryScene";
import { ElectronicsScene } from "./ElectronicsScene";
import { MaidScene } from "./MaidScene";
import { SalesScene } from "./SalesScene";
import { SalonScene } from "./SalonScene";
import { SecurityScene } from "./SecurityScene";
import { SupermartScene } from "./SupermartScene";
import { WaiterScene } from "./WaiterScene";
import { WarehouseScene } from "./WarehouseScene";

export const SCENES: Record<SceneKey, ComponentType> = {
  salon: SalonScene,
  supermart: SupermartScene,
  delivery: DeliveryScene,
  chef: ChefScene,
  maid: MaidScene,
  electronics: ElectronicsScene,
  warehouse: WarehouseScene,
  barista: BaristaScene,
  security: SecurityScene,
  sales: SalesScene,
  waiter: WaiterScene,
  counter: CounterScene,
};
