export async function request (method, route, body = null) {

    let base_url=  `http://localhost:3000${route}` 
    try{
        let options = {
            method: method,
            headers: {
                "Content-Type": "application/json"
            }
        };

        if(body!==null){
            options.body=JSON.stringify(body)
        }

        let response=await fetch(base_url,options).catch(
            error => {
                throw new Error("Network error");
        })
        if(!response.ok){
            throw new Error("API request failed");
        }
        let data =await response.json()
        return data


    }catch(error){
        throw error
    }
    
}
export async function getAllPlants(page){
    return await request("GET",`/plants?_page=${page}&_limit=9`)
}