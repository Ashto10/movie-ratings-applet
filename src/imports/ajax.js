const baseURL = "http://localhost:8080/_server";

function convertObjToBody(obj) {
  let formData = "";
  for (const key in obj) {
    formData += key + "=" + encodeURIComponent(obj[key]) + "&";
  }
  formData = formData.substring(0, formData.length - 1);
  return formData;
}

const connectToServer = (method, relativePath, body = null) => {
  return new Promise((resolve, reject) => {
    var xhr = new XMLHttpRequest();

    xhr.onload = () => {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          resolve(xhr.response);
        } else {
          reject(xhr.statusText);
        }
      }
    };
    xhr.onerror = () => reject(xhr.statusText);

    xhr.open(method, baseURL + relativePath);
    if (method === "POST") {
      xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    }
    xhr.send(body);
  });
};

export function getMovies() {
  return connectToServer("GET", "/get_movies.php")
    .then((res) => JSON.parse(res))
    .catch((error) => console.error(error));
}

export function updateVote(body) {
  return connectToServer("POST", "/update_movie.php", convertObjToBody(body))
    .then((res) => JSON.parse(res))
    .catch((error) => console.error(error));
}

/* ... additional server calls here */
