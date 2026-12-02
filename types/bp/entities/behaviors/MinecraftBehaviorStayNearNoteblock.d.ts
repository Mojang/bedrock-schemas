// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Behaviors Documentation - minecraft:behavior.stay_near_noteblock
 * 
 * minecraft:behavior.stay_near_noteblock Samples
 */

import * as jsoncommon from '../../../common';

/**
 * Entity Stay Near Noteblock Behavior
 * (minecraft:behavior.stay_near_noteblock)
 * The entity will attempt to toss the items from its inventory to
 * a nearby recently played noteblock.
 */
export default interface MinecraftBehaviorStayNearNoteblock {

  control_flags?: string[];

  /**
   * @remarks
   * Sets the time an entity should stay near a noteblock after hearing
   * it.
   */
  listen_time?: number;

  /**
   * @remarks
   * As priority approaches 0, the priority is increased. The higher the
   * priority, the sooner this behavior will be executed as a 
   * goal.
   */
  priority?: number;

  /**
   * @remarks
   * Sets the entity's speed when moving toward the block.
   */
  speed?: number;

  /**
   * @remarks
   * Sets the distance the entity needs to be away from the block to
   * attempt to start the goal.
   */
  start_distance?: number;

  /**
   * @remarks
   * Sets the distance from the block the entity will attempt to
   * reach.
   */
  stop_distance?: number;

}


export enum MinecraftBehaviorStayNearNoteblockControlFlags {
  jump = `jump`,
  look = `look`,
  move = `move`
}