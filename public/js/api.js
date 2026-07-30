const BASE_URL = "http://localhost:5000/api";

async function apiRequest(endpoint, method = "GET", data = null, auth = false) {

    const headers = {
        "Content-Type": "application/json"
    };

    if (auth) {
        headers["Authorization"] = "Bearer " + localStorage.getItem("token");
    }

    const options = {
        method,
        headers
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    try {
        const res = await fetch(BASE_URL + endpoint, options);
        return await res.json();
    } catch (error) {
        console.error(error);

        return {
            success: false,
            message: "Server not responding."
        };
    }
}