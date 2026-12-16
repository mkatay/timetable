import { renderClock, renderInfo, renderRules } from './render';
import './style.css';
import { getData, getLessonInfo } from './util';


/*getData(url, getRules);
setInterval(renderClock, 1000);

window.frissit = function frissit() {
  getInfo(adatok);
}*/

let rulesData=null

window.init=async function init(){
  rulesData=await getData()
  //rádio gombok renderelése
  renderRules(rulesData)
  handleUpdate()
  setInterval(handleUpdate,60000)

}

init()

window.handleUpdate=function handleUpdate(){
   let selected = document.querySelector('input[name="rules"]:checked').value;
  const rules = rulesData[selected].rules;
  const now = new Date();
  //ideiglenes:
  //now.setHours(20,5,0,0)
  const currentTime=`${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`
  //rendereljük az időt
  renderClock(currentTime)
  const info=getLessonInfo(rules,currentTime)
  //rendereljük az infot:
  renderInfo(info)

} 