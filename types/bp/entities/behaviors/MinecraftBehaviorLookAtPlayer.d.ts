// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Behaviors Documentation - minecraft:behavior.look_at_player
 * 
 * minecraft:behavior.look_at_player Samples

Bogged - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/bogged.json

"minecraft:behavior.look_at_player": {
  "priority": 7,
  "look_distance": 8
}


Breeze - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/breeze.json

"minecraft:behavior.look_at_player": {
  "priority": 7,
  "look_distance": 16
}


Cave Spider - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/cave_spider.json

"minecraft:behavior.look_at_player": {
  "priority": 7,
  "look_distance": 6,
  "probability": 0.02
}


Allay - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/allay.json

"minecraft:behavior.look_at_player": {
  "priority": 8,
  "target_distance": 6,
  "probability": 0.02
}


Armadillo - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/armadillo.json

"minecraft:behavior.look_at_player": {
  "priority": 7,
  "target_distance": 6,
  "probability": 0.02,
  "min_look_time": 40,
  "max_look_time": 80
}


Axolotl - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/axolotl.json

"minecraft:behavior.look_at_player": {
  "priority": 10,
  "target_distance": 6,
  "probability": 0.02
}


Camel - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/camel.json

"minecraft:behavior.look_at_player": {
  "priority": 7,
  "target_distance": 6,
  "probability": 0.02
}


Cat - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/cat.json

"minecraft:behavior.look_at_player": {
  "priority": 9
}


Copper Golem - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/copper_golem.json

"minecraft:behavior.look_at_player": {
  "priority": 6,
  "look_distance": 6,
  "probability": 0.02
}


Creeper - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/creeper.json

"minecraft:behavior.look_at_player": {
  "priority": 6,
  "look_distance": 8
}


Dolphin - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/dolphin.json

"minecraft:behavior.look_at_player": {
  "priority": 8,
  "look_distance": 6
}


Drowned - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/drowned.json

"minecraft:behavior.look_at_player": {
  "priority": 8,
  "look_distance": 6,
  "probability": 0.02
}

 */

import * as jsoncommon from '../../../common';

/**
 * Entity Look At Player Behavior 
 * (minecraft:behavior.look_at_player)
 * Compels an entity to look at the player by rotating the `head` bone
 * pose within a set limit.
 * Note: In 1.26.0 the schema is stricter and rejects invalid JSON.
 * The `min_look_time` and `max_look_time` fields are deprecated and
 * replaced by a single `look_time` range (with `min` and `max`).
 * Existing uses of `min_look_time` / `max_look_time` are upgraded
 * automatically.
 */
export default interface MinecraftBehaviorLookAtPlayer {

  /**
   * @remarks
   * The horizontal (left-right) angle of view, in degrees, within which
   * the mob can see a target.
   * 
   * Sample Values:
   * Ravager: 45
   *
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
   * 
   * Sample Values:
   * Bogged: 8
   *
   * Breeze: 16
   *
   * Cave Spider: 6
   *
   */
  look_distance?: number;

  /**
   * @remarks
   * The range of time, in seconds, that the mob keeps looking at
   * the nearest entity matching the filters.
   * 
   * Sample Values:
   * Zombie Horse: [2,4]
   *
   * Campghost: [0,100]
   *
   */
  look_time?: MinecraftBehaviorLookAtPlayerLookTime;

  /**
   * @remarks
   * 
   * Sample Values:
   * Armadillo: 80
   *
   */
  max_look_time?: number;

  /**
   * @remarks
   * 
   * Sample Values:
   * Armadillo: 40
   *
   */
  min_look_time?: number;

  /**
   * @remarks
   * As priority approaches 0, the priority is increased. The higher the
   * priority, the sooner this behavior will be executed as a 
   * goal.
   * 
   * Sample Values:
   * Allay: 8
   *
   * Armadillo: 7
   *
   * Axolotl: 10
   *
   */
  priority?: number;

  /**
   * @remarks
   * The probability, from 0.0 to 1.0, that the mob starts looking at
   * a target. A value of 1.0 is 100%.
   * 
   * Sample Values:
   * Allay: 0.02
   *
   *
   * Elder Guardian: 0.01
   *
   * Enderman: 8
   *
   */
  probability?: number;

  /**
   * @remarks
   * 
   * Sample Values:
   * Allay: 6
   *
   *
   */
  target_distance?: number;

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


export enum MinecraftBehaviorLookAtPlayerControlFlags {
  jump = `jump`,
  look = `look`,
  move = `move`
}


/**
 * Legacy FloatRange (FloatRange)
 */
export interface MinecraftBehaviorLookAtPlayerLookTime {

  max?: number;

  min?: number;

}