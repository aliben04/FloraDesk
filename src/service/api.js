export async function request(method, route, body = null) {
  let base_url = `http://localhost:3000${route}`;
  try {
    let options = {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (body !== null) {
      options.body = JSON.stringify(body);
    }

    let response = await fetch(base_url, options)
    if (!response.ok) {
      throw new Error("API request failed");
    }
    let data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}
export async function getAllPlants(page) {
  return await request("GET", `/plants?_page=${page}&_limit=12`);
}

export async function getMeteoByCity(city) {
  let baseUrl = `https://www.meteosource.com/api/v1/free/point?place_id=${encodeURIComponent(city)}&sections=current%2Cdaily%2Calerts&language=en&units=metric&key=717rf9mgk8kvqvs814a9j4nsici5r767n9f2q5l7`;
  if (city.trim().length < 2) {
    return { ok: false, message: "Please enter at least 2 characters." };
  }
  try {
    let response = await fetch(baseUrl);
    if (!response.ok) {
      return {
        ok: false,
        message: `City "${city.trim()}" not found or weather unavailable.`,
      };
    }
    let weather = await toWeather(await response.json());
    return { ok: true, data: weather };
  } catch (error) {
    return {
      ok: false,
      message: "Unable to connect. Check your internet connection.",
    };
  }
}

async function toWeather(weather) {
  return {
    timezone: weather.timezone.split("/")[0].toString(),
    summary: weather.current.summary,
    temperature: weather.current.temperature,
    windSpead: weather.current.wind.speed,
    precipitation: weather.current.precipitation.total,
    dailySummary: weather.daily.data[0].summary,
  };
}

export async function getPlant(id) {
  return await request("GET",`/plants/${id}`)
}
export async function updatePlant(plant) {
  return await request("PUT",`/plants/${plant.id}`,plant)
}
export async function addPlant(plant) {
  return await request("POST",`/plants`,plant)
}
export async function deletePlant(id) {
  return await request("DELETE",`/plants/${id}`)
}


export async function filtrage_tri(page,searchValeu,category,order){
  let route = `/plants?_page=${page}&_limit=12&`;

  if(searchValeu.length>=2){
    route+=`name_like=${searchValeu}&`
  }
  if(category && category!=="all"){
    route+=`category=${category}&`
  }

  if(order==="name-asc"){
     route += "_sort=name&_order=asc";
  }else if(order==="name-desc"){
     route += "_sort=name&_order=desc";
  }else if(order==="stock-asc"){
     route += "_sort=quantity&_order=asc";
  }
  else if(order==="stock-desc"){
     route += "_sort=quantity&_order=desc";
  }else if(order==="price-desc"){
    route += "_sort=price&_order=desc"
  }else if(order==="price-asc"){
    route += "_sort=price&_order=asc"
  }else{
     route = route.endsWith("&") ? route.slice(0, -1) : route;
  }

  return await request("GET", route);
  

}
