// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Behaviors Documentation - minecraft:behavior.look_at_trading_player
 * 
 * minecraft:behavior.look_at_trading_player Samples

Villager - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/villager.json

"minecraft:behavior.look_at_trading_player": {
  "priority": 2
}


Villager v2 - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/villager_v2.json

"minecraft:behavior.look_at_trading_player": {
  "priority": 7
}


Wandering Trader - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/wandering_trader.json

"minecraft:behavior.look_at_trading_player": {
  "priority": 4
}

 */

import * as jsoncommon from '../../../common';

/**
 * Entity Look At Trading Player Behavior
 * (minecraft:behavior.look_at_trading_player)
 * Compels an entity to look at the player that is currently trading
 * with the entity.
 * Note: Requires the ability to trade in order to work 
 * properly.
 * Note: In 1.26.0 the schema is stricter and rejects invalid JSON.
 * The `min_look_time` and `max_look_time` fields are deprecated and
 * replaced by a single `look_time` range (with `min` and `max`).
 * Existing uses of `min_look_time` / `max_look_time` are upgraded
 * automatically.
 */
export default interface MinecraftBehaviorLookAtTradingPlayer {

  /**
   * @remarks
   * The horizontal (left-right) angle of view, in degrees, within which
   * the mob can see a target.
   */
  angle_of_view_horizontal?: number;

  /**
   * @remarks
   * The vertical (up-down) angle of view, in degrees, within which the
   * mob can see a target.
   */
  angle_of_view_vertical?: number;

  control_flags?: string[];

  /**
   * @remarks
   * The maximum distance, in blocks, at which the mob will look at
   * the nearest entity matching the filters.
   */
  look_distance?: number;

  /**
   * @remarks
   * The range of time, in seconds, that the mob keeps looking at
   * the nearest entity matching the filters.
   */
  look_time?: MinecraftBehaviorLookAtTradingPlayerLookTime;

  /**
   * @remarks
   * As priority approaches 0, the priority is increased. The higher the
   * priority, the sooner this behavior will be executed as a 
   * goal.
   * 
   * Sample Values:
   * Villager: 2
   *
   * Villager v2: 7
   *
   * Wandering Trader: 4
   *
   */
  priority?: number;

  /**
   * @remarks
   * The probability, from 0.0 to 1.0, that the mob starts looking at
   * a target. A value of 1.0 is 100%.
   */
  probability?: number;

  /**
   * @remarks
   * The maximum speed, in degrees per second, at which the mob turns
   * its head left or right (yaw) toward the target.
   */
  turn_speed_horizontal?: number;

  /**
   * @remarks
   * The maximum speed, in degrees per second, at which the mob turns
   * its head up or down (pitch) toward the target.
   */
  turn_speed_vertical?: number;

}


export enum MinecraftBehaviorLookAtTradingPlayerControlFlags {
  jump = `jump`,
  look = `look`,
  move = `move`
}


/**
 * Legacy FloatRange (FloatRange)
 */
export interface MinecraftBehaviorLookAtTradingPlayerLookTime {

  max?: number;

  min?: number;

}