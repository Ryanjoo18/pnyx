import Topic from "../types/Topic";

const API_URL = "http://localhost:8080";

/**
 * Fetches all topics from the backend.
 * Sends a GET request to /topics and returns the list of topics.
 *
 * @returns {Promise<Topic[]>} - A promise that resolves to an array of Topic objects
 * @throws {Error} - If the request fails or returns a non-OK response
 */
export async function getTopics(): Promise<Topic[]> {
    const res = await fetch(`${API_URL}/topics`);

    // Check if the response status is not OK (200–299)
    if (!res.ok) {
        throw new Error("Failed to fetch topics");
    }

    // Parse and return the JSON response as an array of Topic objects
    return res.json();
}

/**
 * Creates a new topic on the backend.
 * Sends a POST request to /topics with the topic name in the request body.
 *
 * @param {string} name - The name of the new topic
 * @returns {Promise<Topic>} - A promise that resolves to the created Topic object
 * @throws {Error} - If the request fails or returns a non-OK response
 */
export async function createTopic(name: string): Promise<Topic> {
    const res = await fetch(`${API_URL}/topics`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json", // JSON body
        },
        body: JSON.stringify({ name }), // Convert name to JSON
    });

    if (!res.ok) {
        throw new Error("Failed to create topic");
    }

    return res.json(); // Return the created topic as JSON
}

/**
 * Deletes a topic by its ID.
 * Sends a DELETE request to /topics/{topic_id}.
 *
 * @param {number} topic_id - The ID of the topic to delete
 * @returns {Promise<void>} - A promise that resolves when deletion is successful
 * @throws {Error} - If the request fails or returns a non-OK response
 */
export async function deleteTopic(topic_id: number): Promise<void> {
    const res = await fetch(`${API_URL}/topics/${topic_id}`, {
        method: "DELETE",
    });

    if (!res.ok) {
        throw new Error("Failed to delete topic");
    }
}

/**
 * Fetches a single topic by its ID.
 * Sends a GET request to /topics/{topic_id}.
 *
 * @param {number} topic_id - The ID of the topic to retrieve
 * @returns {Promise<Topic>} - A promise that resolves to the Topic object
 * @throws {Error} - If the request fails or returns a non-OK response
 */
export async function getTopicById(topic_id: number): Promise<Topic> {
    const res = await fetch(`${API_URL}/topics/${topic_id}`);

    if (!res.ok) {
        throw new Error("Failed to fetch topic");
    }

    return res.json(); // Return the topic as JSON
}

/**
 * Updates a topic's name by its ID.
 * Sends a PATCH request to /topics/{topicId} with the new name in the request body.
 *
 * @param {number} topicId - The ID of the topic to update
 * @param {string} newName - The new name for the topic
 * @returns {Promise<Topic>} - A promise that resolves to the updated Topic object
 * @throws {Error} - If the request fails or returns a non-OK response
 */
export async function updateTopic(topicId: number, newName: string): Promise<Topic> {
    const res = await fetch(`${API_URL}/topics/${topicId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }), // Include updated name in JSON body
    });

    if (!res.ok) throw new Error("Failed to update topic");

    return res.json(); // Return the updated topic as JSON
}
