function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6EoXqQAtwfY":
        Script1();
        break;
      case "6lrfoeyrTB8":
        Script2();
        break;
      case "68EiyE9oGMD":
        Script3();
        break;
      case "6drKGWIHTwq":
        Script4();
        break;
      case "68dQcTTqijh":
        Script5();
        break;
      case "5r4ICJYys1O":
        Script6();
        break;
      case "5mHb0vHjl4Q":
        Script7();
        break;
      case "5ZfCuMLuras":
        Script8();
        break;
      case "6bT9NjhEnRj":
        Script9();
        break;
      case "6WmdTTrRWQk":
        Script10();
        break;
      case "6DLBcISlhlE":
        Script11();
        break;
      case "6PeN5pa2Q7O":
        Script12();
        break;
      case "6e8fMVmmSfX":
        Script13();
        break;
      case "6370NbphKv3":
        Script14();
        break;
      case "6aIwFMPYXbs":
        Script15();
        break;
      case "6Atl3uci7SK":
        Script16();
        break;
      case "5WstZ1FGRQB":
        Script17();
        break;
      case "6P0VrTcz9UZ":
        Script18();
        break;
      case "5wOYasYSAzq":
        Script19();
        break;
      case "5mffcjaWzVC":
        Script20();
        break;
      case "6GjByMNiFU8":
        Script21();
        break;
      case "6EHwsA1WKlo":
        Script22();
        break;
      case "68VJ8kcmVm5":
        Script23();
        break;
      case "69wKB3Yoiqf":
        Script24();
        break;
      case "6CXAS0AcIzl":
        Script25();
        break;
      case "6ETYqYHAhdI":
        Script26();
        break;
      case "6UPWqLf2897":
        Script27();
        break;
      case "5waHTvcsUcz":
        Script28();
        break;
      case "5fTQaVbVyVH":
        Script29();
        break;
      case "6kPrFoeTk1W":
        Script30();
        break;
      case "5VmgcCZbS3F":
        Script31();
        break;
      case "5tGxiIhwYkl":
        Script32();
        break;
      case "5jWSxKuy7hl":
        Script33();
        break;
      case "5ZONLlCOtf5":
        Script34();
        break;
      case "6JHgV5WQMP1":
        Script35();
        break;
      case "5YCtfal5DCA":
        Script36();
        break;
      case "660UaAqsTez":
        Script37();
        break;
      case "69sLIxjg1JU":
        Script38();
        break;
      case "61gprkZmLh9":
        Script39();
        break;
      case "5zc4yXBSeUn":
        Script40();
        break;
      case "5g59FF4eVV7":
        Script41();
        break;
      case "6O4BtxHlR7e":
        Script42();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
window.Script1 = function()
{
  player.once(() => {
const target = object('5ggTVqJa3sm');
const duration = 750;
const easing = 'ease-out';
const id = '5rwcupixkmt';
const growAmount = 0.2;
const delay = 63750;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  player.once(() => {
const target = object('6WbUOhtqSUW');
const duration = 750;
const easing = 'ease-out';
const id = '5VzrES0bQUK';
const growAmount = 0.2;
const delay = 64250;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  player.once(() => {
const target = object('6RRaVt3mbq1');
const duration = 750;
const easing = 'ease-out';
const id = '5mChBSJj2cR';
const growAmount = 0.2;
const delay = 64750;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function()
{
  player.once(() => {
const target = object('5conTABtXM7');
const duration = 750;
const easing = 'ease-out';
const id = '6UxUiJOxMJl';
const growAmount = 0.2;
const delay = 65250;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script5 = function()
{
  const target = object('6RRaVt3mbq1');
const duration = 750;
const easing = 'ease-out';
const id = '5mChBSJj2cR';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6RRaVt3mbq1');
const duration = 750;
const easing = 'ease-out';
const id = '6QQwZbJztIK';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('6RRaVt3mbq1');
const duration = 750;
const easing = 'ease-out';
const id = '6QQwZbJztIK';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('6WbUOhtqSUW');
const duration = 750;
const easing = 'ease-out';
const id = '5VzrES0bQUK';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script9 = function()
{
  const target = object('6WbUOhtqSUW');
const duration = 750;
const easing = 'ease-out';
const id = '5i8d5xiR7zX';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script10 = function()
{
  const target = object('6WbUOhtqSUW');
const duration = 750;
const easing = 'ease-out';
const id = '5i8d5xiR7zX';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script11 = function()
{
  const target = object('5ggTVqJa3sm');
const duration = 750;
const easing = 'ease-out';
const id = '6jWXdDFrMdf';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script12 = function()
{
  const target = object('5ggTVqJa3sm');
const duration = 750;
const easing = 'ease-out';
const id = '5rwcupixkmt';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script13 = function()
{
  const target = object('6T3tE3tsnGM');
const duration = 750;
const easing = 'ease-out';
const id = '5uwsvjMSsSk';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script14 = function()
{
  const target = object('5conTABtXM7');
const duration = 750;
const easing = 'ease-out';
const id = '6UxUiJOxMJl';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script15 = function()
{
  const target = object('5conTABtXM7');
const duration = 750;
const easing = 'ease-out';
const id = '5zfbiF5eCHr';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script16 = function()
{
  const target = object('5conTABtXM7');
const duration = 750;
const easing = 'ease-out';
const id = '5zfbiF5eCHr';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script17 = function()
{
  const target = object('6MLJMwi9gUg');
const duration = 750;
const easing = 'ease-out';
const id = '5koHDGUSPSt';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script18 = function()
{
  const target = object('65crXgTk97K');
const duration = 750;
const easing = 'ease-out';
const id = '6OfoktW1oqD';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script19 = function()
{
  const target = object('65crXgTk97K');
const duration = 750;
const easing = 'ease-out';
const id = '6C5AiguJSuy';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script20 = function()
{
  player.once(() => {
const target = object('65crXgTk97K');
const duration = 750;
const easing = 'ease-out';
const id = '6OfoktW1oqD';
const growAmount = 0.2;
const delay = 8917;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script21 = function()
{
  const target = object('65crXgTk97K');
const duration = 750;
const easing = 'ease-out';
const id = '6C5AiguJSuy';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script22 = function()
{
  const target = object('65crXgTk97K');
const duration = 750;
const easing = 'ease-out';
const id = '6OfoktW1oqD';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script23 = function()
{
  const target = object('6Gr0MQp8cG9');
const duration = 750;
const easing = 'ease-out';
const id = '6TA0JKQHoeW';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script24 = function()
{
  const target = object('6Gr0MQp8cG9');
const duration = 750;
const easing = 'ease-out';
const id = '6H7WrI5O0h3';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script25 = function()
{
  player.once(() => {
const target = object('6Gr0MQp8cG9');
const duration = 750;
const easing = 'ease-out';
const id = '6TA0JKQHoeW';
const growAmount = 0.2;
const delay = 26917;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script26 = function()
{
  const target = object('6Gr0MQp8cG9');
const duration = 750;
const easing = 'ease-out';
const id = '6H7WrI5O0h3';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script27 = function()
{
  const target = object('6Gr0MQp8cG9');
const duration = 750;
const easing = 'ease-out';
const id = '6TA0JKQHoeW';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script28 = function()
{
  const target = object('5ZG5tKpKBGa');
const duration = 750;
const easing = 'ease-out';
const id = '5oFgDOask4X';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script29 = function()
{
  const target = object('5ZG5tKpKBGa');
const duration = 750;
const easing = 'ease-out';
const id = '6iiAtj5ptFp';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script30 = function()
{
  player.once(() => {
const target = object('5ZG5tKpKBGa');
const duration = 750;
const easing = 'ease-out';
const id = '5oFgDOask4X';
const growAmount = 0.2;
const delay = 36812;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script31 = function()
{
  const target = object('5ZG5tKpKBGa');
const duration = 750;
const easing = 'ease-out';
const id = '6iiAtj5ptFp';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script32 = function()
{
  const target = object('5ZG5tKpKBGa');
const duration = 750;
const easing = 'ease-out';
const id = '5oFgDOask4X';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script33 = function()
{
  const target = object('6cyzyfS3Kfb');
const duration = 750;
const easing = 'ease-out';
const id = '5oCG8Vv2dMg';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script34 = function()
{
  const target = object('6cyzyfS3Kfb');
const duration = 750;
const easing = 'ease-out';
const id = '6B5ZQECIzX1';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script35 = function()
{
  player.once(() => {
const target = object('6cyzyfS3Kfb');
const duration = 750;
const easing = 'ease-out';
const id = '5oCG8Vv2dMg';
const growAmount = 0.2;
const delay = 48625;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script36 = function()
{
  const target = object('6cyzyfS3Kfb');
const duration = 750;
const easing = 'ease-out';
const id = '6B5ZQECIzX1';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script37 = function()
{
  const target = object('6cyzyfS3Kfb');
const duration = 750;
const easing = 'ease-out';
const id = '5oCG8Vv2dMg';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script38 = function()
{
  const target = object('6OMPbK2GCmP');
const duration = 750;
const easing = 'ease-out';
const id = '6JAg2ewqzio';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script39 = function()
{
  const target = object('6OMPbK2GCmP');
const duration = 750;
const easing = 'ease-out';
const id = '6qZFemUopO0';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script40 = function()
{
  player.once(() => {
const target = object('6OMPbK2GCmP');
const duration = 750;
const easing = 'ease-out';
const id = '6JAg2ewqzio';
const growAmount = 0.2;
const delay = 17812;
addToTimeline(
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script41 = function()
{
  const target = object('6OMPbK2GCmP');
const duration = 750;
const easing = 'ease-out';
const id = '6qZFemUopO0';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 - shrinkAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script42 = function()
{
  const target = object('6OMPbK2GCmP');
const duration = 750;
const easing = 'ease-out';
const id = '6JAg2ewqzio';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

};
