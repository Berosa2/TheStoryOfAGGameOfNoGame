gdjs.captulo1Code = {};
gdjs.captulo1Code.localVariables = [];
gdjs.captulo1Code.idToCallbackMap = new Map();
gdjs.captulo1Code.GDMetalRedBarObjects1= [];
gdjs.captulo1Code.GDMetalRedBarObjects2= [];
gdjs.captulo1Code.GDCarregando_9595titleObjects1= [];
gdjs.captulo1Code.GDCarregando_9595titleObjects2= [];
gdjs.captulo1Code.GDStory_9595billboardObjects1= [];
gdjs.captulo1Code.GDStory_9595billboardObjects2= [];
gdjs.captulo1Code.GDBoxObjects1= [];
gdjs.captulo1Code.GDBoxObjects2= [];
gdjs.captulo1Code.GDcolisionObjects1= [];
gdjs.captulo1Code.GDcolisionObjects2= [];
gdjs.captulo1Code.GDcolision2Objects1= [];
gdjs.captulo1Code.GDcolision2Objects2= [];
gdjs.captulo1Code.GDNewTextObjects1= [];
gdjs.captulo1Code.GDNewTextObjects2= [];
gdjs.captulo1Code.GDPrateleiraObjects1= [];
gdjs.captulo1Code.GDPrateleiraObjects2= [];
gdjs.captulo1Code.GDPrateleira2Objects1= [];
gdjs.captulo1Code.GDPrateleira2Objects2= [];
gdjs.captulo1Code.GDAObjects1= [];
gdjs.captulo1Code.GDAObjects2= [];
gdjs.captulo1Code.GDSObjects1= [];
gdjs.captulo1Code.GDSObjects2= [];
gdjs.captulo1Code.GDtObjects1= [];
gdjs.captulo1Code.GDtObjects2= [];
gdjs.captulo1Code.GDoObjects1= [];
gdjs.captulo1Code.GDoObjects2= [];
gdjs.captulo1Code.GDrObjects1= [];
gdjs.captulo1Code.GDrObjects2= [];
gdjs.captulo1Code.GDyObjects1= [];
gdjs.captulo1Code.GDyObjects2= [];
gdjs.captulo1Code.GDfObjects1= [];
gdjs.captulo1Code.GDfObjects2= [];
gdjs.captulo1Code.GDgObjects1= [];
gdjs.captulo1Code.GDgObjects2= [];
gdjs.captulo1Code.GDmObjects1= [];
gdjs.captulo1Code.GDmObjects2= [];
gdjs.captulo1Code.GDEObjects1= [];
gdjs.captulo1Code.GDEObjects2= [];
gdjs.captulo1Code.GDnObjects1= [];
gdjs.captulo1Code.GDnObjects2= [];
gdjs.captulo1Code.GDNewTiledSpriteObjects1= [];
gdjs.captulo1Code.GDNewTiledSpriteObjects2= [];
gdjs.captulo1Code.GDtesouraObjects1= [];
gdjs.captulo1Code.GDtesouraObjects2= [];
gdjs.captulo1Code.GDCorrenteObjects1= [];
gdjs.captulo1Code.GDCorrenteObjects2= [];
gdjs.captulo1Code.GDpregoObjects1= [];
gdjs.captulo1Code.GDpregoObjects2= [];


gdjs.captulo1Code.asyncCallback12156684 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.captulo1Code.localVariables);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "Corrente_animação");
}
gdjs.captulo1Code.localVariables.length = 0;
}
gdjs.captulo1Code.idToCallbackMap.set(12156684, gdjs.captulo1Code.asyncCallback12156684);
gdjs.captulo1Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.captulo1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.captulo1Code.asyncCallback12156684(runtimeScene, asyncObjectsList)), 12156684, asyncObjectsList);
}
}

}


};gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDBoxObjects1Objects = Hashtable.newFrom({"Box": gdjs.captulo1Code.GDBoxObjects1});
gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDcolision2Objects1Objects = Hashtable.newFrom({"colision2": gdjs.captulo1Code.GDcolision2Objects1});
gdjs.captulo1Code.asyncCallback12189852 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.captulo1Code.localVariables);
{gdjs.evtTools.camera.hideLayer(runtimeScene, "Corrente_animação");
}
gdjs.captulo1Code.localVariables.length = 0;
}
gdjs.captulo1Code.idToCallbackMap.set(12189852, gdjs.captulo1Code.asyncCallback12189852);
gdjs.captulo1Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.captulo1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.captulo1Code.asyncCallback12189852(runtimeScene, asyncObjectsList)), 12189852, asyncObjectsList);
}
}

}


};gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDBoxObjects1Objects = Hashtable.newFrom({"Box": gdjs.captulo1Code.GDBoxObjects1});
gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDPrateleiraObjects1Objects = Hashtable.newFrom({"Prateleira": gdjs.captulo1Code.GDPrateleiraObjects1});
gdjs.captulo1Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Corrente"), gdjs.captulo1Code.GDCorrenteObjects1);
gdjs.copyArray(runtimeScene.getObjects("MetalRedBar"), gdjs.captulo1Code.GDMetalRedBarObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewText"), gdjs.captulo1Code.GDNewTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("colision"), gdjs.captulo1Code.GDcolisionObjects1);
gdjs.copyArray(runtimeScene.getObjects("colision2"), gdjs.captulo1Code.GDcolision2Objects1);
{for(var i = 0, len = gdjs.captulo1Code.GDMetalRedBarObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDMetalRedBarObjects1[i].SetValue(gdjs.captulo1Code.GDMetalRedBarObjects1[i].Value(null) + (20), null);
}
}
{for(var i = 0, len = gdjs.captulo1Code.GDcolisionObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDcolisionObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.captulo1Code.GDcolision2Objects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDcolision2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.captulo1Code.GDNewTextObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDNewTextObjects1[i].getBehavior("Opacity").setOpacity(gdjs.captulo1Code.GDNewTextObjects1[i].getBehavior("Opacity").getOpacity() - (2));
}
}
{for(var i = 0, len = gdjs.captulo1Code.GDCorrenteObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDCorrenteObjects1[i].getBehavior("Resizable").setHeight(gdjs.captulo1Code.GDCorrenteObjects1[i].getBehavior("Resizable").getHeight() + (20));
}
}
{for(var i = 0, len = gdjs.captulo1Code.GDCorrenteObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDCorrenteObjects1[i].setY(gdjs.captulo1Code.GDCorrenteObjects1[i].getY() - (20));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Story_billboard"), gdjs.captulo1Code.GDStory_9595billboardObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.captulo1Code.GDStory_9595billboardObjects1.length;i<l;++i) {
    if ( gdjs.captulo1Code.GDStory_9595billboardObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.captulo1Code.GDStory_9595billboardObjects1[k] = gdjs.captulo1Code.GDStory_9595billboardObjects1[i];
        ++k;
    }
}
gdjs.captulo1Code.GDStory_9595billboardObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.captulo1Code.GDBoxObjects1);
{for(var i = 0, len = gdjs.captulo1Code.GDBoxObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDBoxObjects1[i].setY(gdjs.captulo1Code.GDBoxObjects1[i].getY() + (10));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.captulo1Code.GDBoxObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.captulo1Code.GDBoxObjects1.length;i<l;++i) {
    if ( gdjs.captulo1Code.GDBoxObjects1[i].getY() >= 10 ) {
        isConditionTrue_0 = true;
        gdjs.captulo1Code.GDBoxObjects1[k] = gdjs.captulo1Code.GDBoxObjects1[i];
        ++k;
    }
}
gdjs.captulo1Code.GDBoxObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12121180);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.captulo1Code.GDBoxObjects1 */
{for(var i = 0, len = gdjs.captulo1Code.GDBoxObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDBoxObjects1[i].getBehavior("PlatformerObject").setGravity(1000);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "Corrente_animação");
}

{ //Subevents
gdjs.captulo1Code.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.captulo1Code.GDBoxObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.captulo1Code.GDBoxObjects1.length;i<l;++i) {
    if ( gdjs.captulo1Code.GDBoxObjects1[i].getBehavior("Arrastável").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.captulo1Code.GDBoxObjects1[k] = gdjs.captulo1Code.GDBoxObjects1[i];
        ++k;
    }
}
gdjs.captulo1Code.GDBoxObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() > 0);
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.captulo1Code.GDBoxObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Story_billboard"), gdjs.captulo1Code.GDStory_9595billboardObjects1);
gdjs.copyArray(runtimeScene.getObjects("colision2"), gdjs.captulo1Code.GDcolision2Objects1);
{runtimeScene.getScene().getVariables().getFromIndex(0).sub((( gdjs.captulo1Code.GDBoxObjects1.length === 0 ) ? 0 :gdjs.captulo1Code.GDBoxObjects1[0].getDistanceToObject((gdjs.captulo1Code.GDcolision2Objects1.length !== 0 ? gdjs.captulo1Code.GDcolision2Objects1[0] : null))) / 2);
}
{for(var i = 0, len = gdjs.captulo1Code.GDStory_9595billboardObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDStory_9595billboardObjects1[i].setAngle(5);
}
}
{for(var i = 0, len = gdjs.captulo1Code.GDStory_9595billboardObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDStory_9595billboardObjects1[i].setY(gdjs.captulo1Code.GDStory_9595billboardObjects1[i].getY() - (2));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.captulo1Code.GDBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("colision2"), gdjs.captulo1Code.GDcolision2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() < 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDBoxObjects1Objects, gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDcolision2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(12060692);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Story_billboard"), gdjs.captulo1Code.GDStory_9595billboardObjects1);
{for(var i = 0, len = gdjs.captulo1Code.GDStory_9595billboardObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDStory_9595billboardObjects1[i].setAngle(0);
}
}
{for(var i = 0, len = gdjs.captulo1Code.GDStory_9595billboardObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDStory_9595billboardObjects1[i].getBehavior("PlatformerObject").setGravity(400);
}
}
{gdjs.evtTools.camera.showLayer(runtimeScene, "Corrente_animação");
}

{ //Subevents
gdjs.captulo1Code.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() > 0);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Story_billboard"), gdjs.captulo1Code.GDStory_9595billboardObjects1);
{for(var i = 0, len = gdjs.captulo1Code.GDStory_9595billboardObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDStory_9595billboardObjects1[i].getBehavior("CancellableDraggable").CancelLastDraggingS(0.1, "linear", 928, 64, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "r");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "captulo1");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Box"), gdjs.captulo1Code.GDBoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("Prateleira"), gdjs.captulo1Code.GDPrateleiraObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDBoxObjects1Objects, gdjs.captulo1Code.mapOfGDgdjs_9546captulo1Code_9546GDPrateleiraObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.captulo1Code.GDPrateleiraObjects1 */
{for(var i = 0, len = gdjs.captulo1Code.GDPrateleiraObjects1.length ;i < len;++i) {
    gdjs.captulo1Code.GDPrateleiraObjects1[i].getBehavior("Physics2").setDynamic();
}
}
}

}


};

gdjs.captulo1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.captulo1Code.GDMetalRedBarObjects1.length = 0;
gdjs.captulo1Code.GDMetalRedBarObjects2.length = 0;
gdjs.captulo1Code.GDCarregando_9595titleObjects1.length = 0;
gdjs.captulo1Code.GDCarregando_9595titleObjects2.length = 0;
gdjs.captulo1Code.GDStory_9595billboardObjects1.length = 0;
gdjs.captulo1Code.GDStory_9595billboardObjects2.length = 0;
gdjs.captulo1Code.GDBoxObjects1.length = 0;
gdjs.captulo1Code.GDBoxObjects2.length = 0;
gdjs.captulo1Code.GDcolisionObjects1.length = 0;
gdjs.captulo1Code.GDcolisionObjects2.length = 0;
gdjs.captulo1Code.GDcolision2Objects1.length = 0;
gdjs.captulo1Code.GDcolision2Objects2.length = 0;
gdjs.captulo1Code.GDNewTextObjects1.length = 0;
gdjs.captulo1Code.GDNewTextObjects2.length = 0;
gdjs.captulo1Code.GDPrateleiraObjects1.length = 0;
gdjs.captulo1Code.GDPrateleiraObjects2.length = 0;
gdjs.captulo1Code.GDPrateleira2Objects1.length = 0;
gdjs.captulo1Code.GDPrateleira2Objects2.length = 0;
gdjs.captulo1Code.GDAObjects1.length = 0;
gdjs.captulo1Code.GDAObjects2.length = 0;
gdjs.captulo1Code.GDSObjects1.length = 0;
gdjs.captulo1Code.GDSObjects2.length = 0;
gdjs.captulo1Code.GDtObjects1.length = 0;
gdjs.captulo1Code.GDtObjects2.length = 0;
gdjs.captulo1Code.GDoObjects1.length = 0;
gdjs.captulo1Code.GDoObjects2.length = 0;
gdjs.captulo1Code.GDrObjects1.length = 0;
gdjs.captulo1Code.GDrObjects2.length = 0;
gdjs.captulo1Code.GDyObjects1.length = 0;
gdjs.captulo1Code.GDyObjects2.length = 0;
gdjs.captulo1Code.GDfObjects1.length = 0;
gdjs.captulo1Code.GDfObjects2.length = 0;
gdjs.captulo1Code.GDgObjects1.length = 0;
gdjs.captulo1Code.GDgObjects2.length = 0;
gdjs.captulo1Code.GDmObjects1.length = 0;
gdjs.captulo1Code.GDmObjects2.length = 0;
gdjs.captulo1Code.GDEObjects1.length = 0;
gdjs.captulo1Code.GDEObjects2.length = 0;
gdjs.captulo1Code.GDnObjects1.length = 0;
gdjs.captulo1Code.GDnObjects2.length = 0;
gdjs.captulo1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.captulo1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.captulo1Code.GDtesouraObjects1.length = 0;
gdjs.captulo1Code.GDtesouraObjects2.length = 0;
gdjs.captulo1Code.GDCorrenteObjects1.length = 0;
gdjs.captulo1Code.GDCorrenteObjects2.length = 0;
gdjs.captulo1Code.GDpregoObjects1.length = 0;
gdjs.captulo1Code.GDpregoObjects2.length = 0;

gdjs.captulo1Code.eventsList2(runtimeScene);
gdjs.captulo1Code.GDMetalRedBarObjects1.length = 0;
gdjs.captulo1Code.GDMetalRedBarObjects2.length = 0;
gdjs.captulo1Code.GDCarregando_9595titleObjects1.length = 0;
gdjs.captulo1Code.GDCarregando_9595titleObjects2.length = 0;
gdjs.captulo1Code.GDStory_9595billboardObjects1.length = 0;
gdjs.captulo1Code.GDStory_9595billboardObjects2.length = 0;
gdjs.captulo1Code.GDBoxObjects1.length = 0;
gdjs.captulo1Code.GDBoxObjects2.length = 0;
gdjs.captulo1Code.GDcolisionObjects1.length = 0;
gdjs.captulo1Code.GDcolisionObjects2.length = 0;
gdjs.captulo1Code.GDcolision2Objects1.length = 0;
gdjs.captulo1Code.GDcolision2Objects2.length = 0;
gdjs.captulo1Code.GDNewTextObjects1.length = 0;
gdjs.captulo1Code.GDNewTextObjects2.length = 0;
gdjs.captulo1Code.GDPrateleiraObjects1.length = 0;
gdjs.captulo1Code.GDPrateleiraObjects2.length = 0;
gdjs.captulo1Code.GDPrateleira2Objects1.length = 0;
gdjs.captulo1Code.GDPrateleira2Objects2.length = 0;
gdjs.captulo1Code.GDAObjects1.length = 0;
gdjs.captulo1Code.GDAObjects2.length = 0;
gdjs.captulo1Code.GDSObjects1.length = 0;
gdjs.captulo1Code.GDSObjects2.length = 0;
gdjs.captulo1Code.GDtObjects1.length = 0;
gdjs.captulo1Code.GDtObjects2.length = 0;
gdjs.captulo1Code.GDoObjects1.length = 0;
gdjs.captulo1Code.GDoObjects2.length = 0;
gdjs.captulo1Code.GDrObjects1.length = 0;
gdjs.captulo1Code.GDrObjects2.length = 0;
gdjs.captulo1Code.GDyObjects1.length = 0;
gdjs.captulo1Code.GDyObjects2.length = 0;
gdjs.captulo1Code.GDfObjects1.length = 0;
gdjs.captulo1Code.GDfObjects2.length = 0;
gdjs.captulo1Code.GDgObjects1.length = 0;
gdjs.captulo1Code.GDgObjects2.length = 0;
gdjs.captulo1Code.GDmObjects1.length = 0;
gdjs.captulo1Code.GDmObjects2.length = 0;
gdjs.captulo1Code.GDEObjects1.length = 0;
gdjs.captulo1Code.GDEObjects2.length = 0;
gdjs.captulo1Code.GDnObjects1.length = 0;
gdjs.captulo1Code.GDnObjects2.length = 0;
gdjs.captulo1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.captulo1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.captulo1Code.GDtesouraObjects1.length = 0;
gdjs.captulo1Code.GDtesouraObjects2.length = 0;
gdjs.captulo1Code.GDCorrenteObjects1.length = 0;
gdjs.captulo1Code.GDCorrenteObjects2.length = 0;
gdjs.captulo1Code.GDpregoObjects1.length = 0;
gdjs.captulo1Code.GDpregoObjects2.length = 0;


return;

}

gdjs['captulo1Code'] = gdjs.captulo1Code;
