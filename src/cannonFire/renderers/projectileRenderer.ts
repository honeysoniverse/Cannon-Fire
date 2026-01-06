export class ProjectileRenderer {
  static createProjectile(x: number, y: number, stage: any, createjs: any): any {
    const shape = new createjs.Shape();
    shape.graphics.beginRadialGradientFill(['#fef3c7', '#fbbf24'], [0, 1], 0, 0, 0, 0, 0, 6)
      .drawCircle(0, 0, 6);
    shape.graphics.beginStroke('#f59e0b').setStrokeStyle(2).drawCircle(0, 0, 6);
    shape.x = x;
    shape.y = y;
    stage.addChild(shape);
    return shape;
  }
}