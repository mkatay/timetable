import { updateClock } from "./util";

export function renderRules(data){
    let html = "";
    let index = 0;
    for (const key in data) {
        html += `
        <label>
            <input type="radio" name="rules" value="${key}" ${index === 0 ? "checked" : ""}
            onchange="handleUpdate()"
            >
            ${data[key].title}
        </label>
        `;
        index ++;
    }
    document.querySelector(".class").innerHTML = html;
}


export function renderClock(){
    const obj=updateClock()
    document.querySelector(".clock").innerHTML = `<h1>${obj.hours}:${obj.minutes}</h1>`;
}

export function renderInfo(info){
    console.log("info:",info);
    
    let html=""
    if(info.type=='óra'){
        html=`Jelenleg a ${info.id}.óra van.<br>
            Vége:${info.to}<br>
            Hátralevő idő:${info.remaining} perc
        `
    }
    if(info.type=='szünet'){
        html=` Szünet van.<br>
            A ${info.nextLesson}.óra ${info.nextStart}-kor kezdődik.
        `
    }
    if(info.type=='vége') html='Vége a tanításnak!'

    document.querySelector(".info").innerHTML = html;

}