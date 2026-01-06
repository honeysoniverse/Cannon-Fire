export class TargetRenderer {
  static createTarget(target: any, stage: any, createjs: any): any {
    const container = new createjs.Container();
    
    const glow = new createjs.Shape();
    glow.graphics.beginRadialGradientFill(['rgba(252, 129, 129, 0.3)', 'rgba(252, 129, 129, 0)'], 
      [0, 1], 0, 0, 0, 0, 0, target.radius + 10)
      .drawCircle(0, 0, target.radius + 10);
    container.addChild(glow);
    
    const shape = new createjs.Shape();
    shape.graphics.beginRadialGradientFill(['#fc8181', '#f56565'], [0, 1], 0, 0, 0, 0, 0, target.radius)
      .drawCircle(0, 0, target.radius);
    shape.graphics.beginStroke('#ef4444').setStrokeStyle(3).drawCircle(0, 0, target.radius);
    
    shape.graphics.beginFill('#fee').drawCircle(0, 0, target.radius * 0.4);
    shape.graphics.beginStroke('#fc8181').setStrokeStyle(2).drawCircle(0, 0, target.radius * 0.4);
    
    container.addChild(shape);
    container.x = target.x;
    container.y = target.y;
    stage.addChild(container);
    
    return container;
  }
  
  static markAsHit(container: any, radius: number): void {
    container.alpha = 0.4;
    const shape = container.children[1];
    shape.graphics.clear()
      .beginRadialGradientFill(['#68d391', '#48bb78'], [0, 1], 0, 0, 0, 0, 0, radius)
      .drawCircle(0, 0, radius);
    shape.graphics.beginStroke('#38a169').setStrokeStyle(3).drawCircle(0, 0, radius);
  }
  
  static reset(container: any, radius: number, createjs: any): void {
    container.alpha = 1.0;
    container.removeAllChildren();
    
    const glow = new createjs.Shape();
    glow.graphics.beginRadialGradientFill(['rgba(252, 129, 129, 0.3)', 'rgba(252, 129, 129, 0)'], 
      [0, 1], 0, 0, 0, 0, 0, radius + 10)
      .drawCircle(0, 0, radius + 10);
    container.addChild(glow);
    
    const shape = new createjs.Shape();
    shape.graphics.beginRadialGradientFill(['#fc8181', '#f56565'], [0, 1], 0, 0, 0, 0, 0, radius)
      .drawCircle(0, 0, radius);
    shape.graphics.beginStroke('#ef4444').setStrokeStyle(3).drawCircle(0, 0, radius);
    shape.graphics.beginFill('#fee').drawCircle(0, 0, radius * 0.4);
    shape.graphics.beginStroke('#fc8181').setStrokeStyle(2).drawCircle(0, 0, radius * 0.4);
    
    container.addChild(shape);
  }
}