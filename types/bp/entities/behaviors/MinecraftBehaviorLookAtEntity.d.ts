// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Entity Behaviors Documentation - minecraft:behavior.look_at_entity
 * 
 * minecraft:behavior.look_at_entity Samples

Vex - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/vex.json

"minecraft:behavior.look_at_entity": {
  "priority": 9,
  "look_distance": 6,
  "probability": 0.02,
  "filters": {
    "test": "is_family",
    "subject": "other",
    "value": "mob"
  }
}


Evocation Illager - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/evocation_illager.json

"minecraft:behavior.look_at_entity": {
  "priority": 10,
  "look_distance": 8,
  "filters": {
    "test": "is_family",
    "subject": "other",
    "value": "mob"
  }
}


Ravager - https://github.com/Mojang/bedrock-samples/tree/preview/behavior_pack/entities/ravager.json

"minecraft:behavior.look_at_entity": {
  "priority": 10,
  "look_distance": 8,
  "angle_of_view_horizontal": 45,
  "filters": {
    "test": "is_family",
    "subject": "other",
    "value": "mob"
  }
}

 */

import * as jsoncommon from '../../../common';

/**
 * Entity Look At Entity Behavior 
 * (minecraft:behavior.look_at_entity)
 * Compels an entity to look at a specific entity by rotating the
 * `head` bone pose within a set limit.
 * Note: In 1.26.0 the schema is stricter and rejects invalid JSON.
 * The `min_look_time` and `max_look_time` fields are deprecated and
 * replaced by a single `look_time` range (with `min` and `max`).
 * Existing uses of `min_look_time` / `max_look_time` are upgraded
 * automatically.
 */
export default interface MinecraftBehaviorLookAtEntity {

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
   * Filters that determine which entities the mob can look at.
   * 
   * Sample Values:
   * Evocation Illager: {"test":"is_family","subject":"other","value":"mob"}
   *
   *
   */
  filters?: MinecraftBehaviorLookAtEntityFilters;

  /**
   * @remarks
   * The maximum distance, in blocks, at which the mob will look at
   * the nearest entity matching the filters.
   * 
   * Sample Values:
   * Evocation Illager: 8
   *
   *
   * Vex: 6
   *
   */
  look_distance?: number;

  /**
   * @remarks
   * The range of time, in seconds, that the mob keeps looking at
   * the nearest entity matching the filters.
   */
  look_time?: MinecraftBehaviorLookAtEntityLookTime;

  /**
   * @remarks
   * As priority approaches 0, the priority is increased. The higher the
   * priority, the sooner this behavior will be executed as a 
   * goal.
   * 
   * Sample Values:
   * Evocation Illager: 10
   *
   *
   * Vex: 9
   *
   */
  priority?: number;

  /**
   * @remarks
   * The probability, from 0.0 to 1.0, that the mob starts looking at
   * a target. A value of 1.0 is 100%.
   * 
   * Sample Values:
   * Vex: 0.02
   *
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


export enum MinecraftBehaviorLookAtEntityControlFlags {
  jump = `jump`,
  look = `look`,
  move = `move`
}


/**
 * Filters (filters)
 */
export interface MinecraftBehaviorLookAtEntityFilters {

  /**
   * @remarks
   * The domain the test should be performed in.
   */
  domain?: object;

  /**
   * @remarks
   * The comparison to apply with 'value'.
   */
  operator?: object;

  /**
   * @remarks
   * The subject of this filter test.
   */
  subject?: object;

  /**
   * @remarks
   * The name of the test to apply.
   */
  test: string;

  /**
   * @remarks
   * The value being compared with the test.
   */
  value?: object;

}


/**
 * Legacy FloatRange (FloatRange)
 */
export interface MinecraftBehaviorLookAtEntityLookTime {

  max?: number;

  min?: number;

}