const url = "https://raw.githubusercontent.com/mkatay/json_bells/refs/heads/main/rules";
//export let adatok = {};//globális?

export async function getData() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Hiba az adatok lekérésekor: ", error);
    }
}

export function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return {hours, minutes};
}

function timeToMinutes(time){
    const [hours,minutes]=time.split(':').map(Number)
    return hours*60+minutes

}

export function getLessonInfo(rules,currentTime){
    const now=timeToMinutes(currentTime)
    for (const obj of rules) {
        const start=timeToMinutes(obj.from)
        const end=timeToMinutes(obj.to)
        if(now>=start && now<end){
            return {type:'óra', id:obj.id, from:obj.from, to:obj.to, remaining: end - now}
        }
        if(now<start){
            return {type:'szünet', nextLesson:obj.id, nextStart:obj.from, remaining: start - now}
        }
    }
    return {type :'vége'}

}