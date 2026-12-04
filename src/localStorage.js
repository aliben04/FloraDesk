export function setCity(valeu){
    localStorage.setItem("city",valeu)
}

export function getCity(){
    return localStorage.getItem("city")
}