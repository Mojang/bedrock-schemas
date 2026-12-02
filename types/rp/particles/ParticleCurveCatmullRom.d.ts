// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.
// Type definitions for working with Minecraft Bedrock Edition pack JSON schemas.
// Project: https://learn.microsoft.com/minecraft/creator/

/**
 * @packageDocumentation
 * Contains types for working with various Minecraft Bedrock Edition JSON schemas.
 * 
 * Particles Documentation - minecraft:particle_curve_catmull_rom
 */

import * as jsoncommon from '../../common';

/**
 * Client Particles Particle Curve Catmull Rom
 * (particle_curve_catmull_rom)
 */
export default interface ParticleCurveCatmullRom {

  horizontal_range?: { [key: string]: string };

  input: { [key: string]: string };

  nodes: object;

  type: ParticleCurveCatmullRomType;

}


export enum ParticleCurveCatmullRomType {
  catmullRom = `catmull_rom`
}