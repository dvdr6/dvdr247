/**
 * File: visitorTracker.js (Final Fix Attempt)
 * Description: Relies on a robust check to ensure the URL is usable.
 */

const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1576214372101922919/uISNNG3hGWSVqjRcIW7NcCTpb2EEF7fNchCNe8yFS0SdOO2uSdPqTh0FCkMgh0cmDGJ_';

/**
 * Fetches the visitor's public IP address using an external API service.
 * @returns {Promise} The public IP address or an error string.
 */
async function getVisitorIp() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        if (!response.ok) {
            console.error("DEBUG: IP Fetch Failed - HTTP Error");
            return 'Unknown (HTTP Error)';
        }
        const data = await response.json();
        return data.ip;
    } catch (error) {
        console.error("DEBUG: IP Fetch Failed - Network Error", error);
        return 'Unknown (Network Error)';
    }
}

/**
 * Gets the current full URL, leveraging the global window object.
 * @returns {string} The full URL being visited.
 */
function getVisitLink() {
    return window.location.href;
}

/**
 * Constructs the payload and sends the data to the specified Discord webhook.
 * @param {string} ip - The visitor's IP address.
 * @param {string} url - The full URL being visited.
 * @returns {Promise}
 */
async function sendToDiscord(ip, url) {
    // *** FIX APPLIED HERE ***: Simplified check to rely only on the variable being set.
    if (!DISCORD_WEBHOOK_URL) 
    {
        console.error("DEBUG: Webhook URL is NOT configured (Variable is empty).");
        return;
    }

    const payload = {
        content: `📊 **Visitor Tracking Report** 📊\n` +
                 `**IP Address:** \`${ip}\`\n` +
                 `**Visited Link:** [${url}](${url})\n\n` +
                 `*Report generated via DIG-ONE tracking script.*`
    };

    try {
        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorBody = await response.text();
            console.error(`DEBUG: Discord API Error - Status ${response.status}. Response Body: ${errorBody}`);
        } else {
            console.log("DEBUG: Discord Send Success!");
        }

    } catch (error) {
        console.error("DEBUG: Discord Send Failed - Connection Error", error);
    }
}

/**
 * Orchestrates the process: gathers data and sends it to Discord.
 */
async function trackAndSend() {
    try {
        const ip = await getVisitorIp();
        const url = getVisitLink();
        await sendToDiscord(ip, url);
    } catch (error) {
        // Suppress errors from tracking process itself
    }
}

// --- Execution ---
trackAndSend();