import type { Projectile, Target, Vec2 } from "../types";

export class PhysicsEngine {
  static updateProjectile(proj: Projectile, gravity: number, dt: number): void {
    proj.velocity.y += gravity * dt;
    proj.position.x += proj.velocity.x * dt;
    proj.position.y += proj.velocity.y * dt;
  }

  static checkCollision(proj: Vec2, target: Target): boolean {
    const dx = proj.x - target.position.x;
    const dy = proj.y - target.position.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance <= target.radius;
  }

  static isOutOfBounds(pos: Vec2, width: number, height: number): boolean {
    return pos.x < 0 || pos.x > width || pos.y < 0 || pos.y > height;
  }
}