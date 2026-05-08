/**
 * API Utility for handling GET and POST requests.
 */
class ApiUtils {
    /**
     * @param {import('@playwright/test').APIRequestContext} request
     */
    constructor(request) {
        this.request = request;
    }

    /**
     * Performs a GET request.
     * @param {string} endpoint
     * @param {Object} headers
     * @returns {Promise<import('@playwright/test').APIResponse>}
     */
    async getRequest(endpoint, headers = {}) {
        return await this.request.get(endpoint, {
            headers: {
                'Content-Type': 'application/json',
                ...headers
            }
        });
    }

    /**
     * Performs a POST request.
     * @param {string} endpoint
     * @param {Object} payload
     * @param {Object} headers
     * @returns {Promise<import('@playwright/test').APIResponse>}
     */
    async postRequest(endpoint, payload, headers = {}) {
        return await this.request.post(endpoint, {
            data: payload,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            }
        });
    }
}

export default ApiUtils;
