export class CannonRenderer {
  static createCannon(cannon: any, stage: any, createjs: any): any {
    const parts: any = {};
    
    parts.wheel1 = new createjs.Shape();
    parts.wheel1.graphics.beginFill('#2d3748').drawCircle(0, 0, 12);
    parts.wheel1.graphics.beginStroke('#1a202c').setStrokeStyle(2).drawCircle(0, 0, 12);
    parts.wheel1.x = cannon.x - 15;
    parts.wheel1.y = cannon.y + 20;
    stage.addChild(parts.wheel1);
    
    parts.wheel2 = new createjs.Shape();
    parts.wheel2.graphics.beginFill('#2d3748').drawCircle(0, 0, 12);
    parts.wheel2.graphics.beginStroke('#1a202c').setStrokeStyle(2).drawCircle(0, 0, 12);
    parts.wheel2.x = cannon.x + 15;
    parts.wheel2.y = cannon.y + 20;
    stage.addChild(parts.wheel2);
    
    parts.platform = new createjs.Shape();
    parts.platform.graphics.beginFill('#4a5568').drawRect(-30, -5, 60, 30);
    parts.platform.x = cannon.x;
    parts.platform.y = cannon.y + 5;
    stage.addChild(parts.platform);
    
    parts.base = new createjs.Shape();
    parts.base.graphics.beginFill('#5a6c7d').drawCircle(0, 0, 22);
    parts.base.graphics.beginStroke('#4a5568').setStrokeStyle(3).drawCircle(0, 0, 22);
    parts.base.x = cannon.x;
    parts.base.y = cannon.y;
    stage.addChild(parts.base);
    
    parts.barrel = new createjs.Shape();
    parts.barrel.graphics.beginLinearGradientFill(['#8b95a5', '#718096'], [0, 1], 0, -10, 0, 10)
      .drawRoundRect(0, -12, cannon.length, 24, 4);
    parts.barrel.graphics.beginStroke('#4a5568').setStrokeStyle(2)
      .drawRoundRect(0, -12, cannon.length, 24, 4);
    parts.barrel.x = cannon.x;
    parts.barrel.y = cannon.y;
    parts.barrel.rotation = 0;
    stage.addChild(parts.barrel);
    
    return parts;
  }
}