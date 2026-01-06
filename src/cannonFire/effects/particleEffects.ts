export class ParticleEffect {
  particles: any[];
  stage: any;
  
  constructor(stage: any) {
    this.stage = stage;
    this.particles = [];
  }
  
  createExplosion(x: number, y: number, createjs: any): void {
    for (let i = 0; i < 15; i++) {
      const particle = new createjs.Shape();
      const size = Math.random() * 4 + 2;
      particle.graphics.beginFill(`hsl(${Math.random() * 60 + 20}, 100%, 60%)`).drawCircle(0, 0, size);
      particle.x = x;
      particle.y = y;
      
      const angle = (Math.PI * 2 * i) / 15;
      const speed = Math.random() * 3 + 2;
      
      this.particles.push({
        shape: particle,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 30
      });
      
      this.stage.addChild(particle);
    }
  }
  
  update(): void {
    this.particles = this.particles.filter(p => {
      p.shape.x += p.vx;
      p.shape.y += p.vy;
      p.vy += 0.2;
      p.life--;
      p.shape.alpha = p.life / 30;
      
      if (p.life <= 0) {
        this.stage.removeChild(p.shape);
        return false;
      }
      return true;
    });
  }
}
