import { CannonRenderer } from "../renderers/cannonRenderer";
import { ParticleEffect } from "../effects/particleEffects";
import { PhysicsEngine } from "../physics/physicsEngine";
import { ProjectileRenderer } from "../renderers/projectileRenderer";
import { TargetRenderer } from "../renderers/targetRenderer";
import type { GameConfig, Projectile, Target } from "../types";
import { SoundManager } from "../utils/soundManager";

export class GameController {
  private targets: Target[];
  private projectiles: Projectile[];
  private config: GameConfig;
  private stage: any;
  private cannonParts: any;
  private soundManager: SoundManager;
  private particleEffect: ParticleEffect;
  private aimLine: any;

  constructor(config: GameConfig, stage: any, createjs: any) {
    this.config = config;
    this.stage = stage;
    this.targets = [];
    this.projectiles = [];
    this.soundManager = new SoundManager();
    this.particleEffect = new ParticleEffect(stage);

    this.aimLine = new createjs.Shape();
    this.stage.addChild(this.aimLine);

    this.cannonParts = CannonRenderer.createCannon(config.cannon, stage, createjs);
    this.initializeTargets(createjs);
  }

  private initializeTargets(createjs: any): void {
    this.config.targets.forEach(t => {
      const container = TargetRenderer.createTarget(t, this.stage, createjs);

      this.targets.push({
        id: t.id,
        position: { x: t.x, y: t.y },
        radius: t.radius,
        isHit: false,
        shape: container
      });
    });
  }

  updateCannonAngle(mouseY: number): void {
    const cannon = this.config.cannon;
    const dy = mouseY - cannon.y;
    const dx = 100;
    const angle = Math.atan2(dy, dx);

    const clampedAngle = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, angle));
    this.cannonParts.barrel.rotation = clampedAngle * (180 / Math.PI);
  }

  getTargets(): Target[] {
    return this.targets;
  }

  getProjectiles(): Projectile[] {
    return this.projectiles;
  }

  fireProjectile(createjs: any): void {
    this.soundManager.playFireSound();

    const speed = this.config.physics.initialSpeed;
    const cannon = this.config.cannon;
    const angleRad = this.cannonParts.barrel.rotation * (Math.PI / 180);

    const startX = cannon.x + Math.cos(angleRad) * cannon.length;
    const startY = cannon.y + Math.sin(angleRad) * cannon.length;

    const shape = ProjectileRenderer.createProjectile(startX, startY, this.stage, createjs);

    this.projectiles.push({
      position: { x: startX, y: startY },
      velocity: {
        x: Math.cos(angleRad) * speed,
        y: Math.sin(angleRad) * speed
      },
      active: true,
      shape: shape,
      trail: []
    });
  }

  update(width: number, height: number, createjs: any): void {
    const dt = 1;

    this.particleEffect.update();

    this.projectiles = this.projectiles.filter(proj => {
      if (!proj.active) return false;

      proj.trail.push({ x: proj.position.x, y: proj.position.y });
      if (proj.trail.length > 15) proj.trail.shift();

      PhysicsEngine.updateProjectile(proj, this.config.physics.gravity, dt);

      proj.shape.x = proj.position.x;
      proj.shape.y = proj.position.y;

      if (PhysicsEngine.isOutOfBounds(proj.position, width, height)) {
        this.stage.removeChild(proj.shape);
        return false;
      }

      for (const target of this.targets) {
        if (!target.isHit && PhysicsEngine.checkCollision(proj.position, target)) {
          target.isHit = true;
          this.soundManager.playHitSound();
          this.particleEffect.createExplosion(target.position.x, target.position.y, createjs);

          TargetRenderer.markAsHit(target.shape, target.radius);

          this.stage.removeChild(proj.shape);
          return false;
        }
      }

      return true;
    });
  }

  isGameComplete(): boolean {
    return this.targets.every(t => t.isHit);
  }

  playCompleteSound(): void {
    this.soundManager.playCompleteSound();
  }

  reset(createjs: any): void {
    this.projectiles.forEach(proj => {
      this.stage.removeChild(proj.shape);
    });
    this.projectiles = [];

    this.targets.forEach(t => {
      t.isHit = false;
      TargetRenderer.reset(t.shape, t.radius, createjs);
    });
  }
}