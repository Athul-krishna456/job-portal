import { Webhook } from "svix";
import User from "../models/User.js";

// A webhook is a way for one app to send a message to another app automatically when something happens.

// api controllers function to manage clerk user with database
export const clerkWebhooks = async (req, res) => {
        try {
        // create a svix instance with clerk webhook secret
        const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET); // fixed typo in env var name
// Verify the Webhook Signature
        // verifying Headers
        // Clerk sends three custom headers:
        // svix-id
        // svix-timestamp
        // svix-signature
        await whook.verify(
            JSON.stringify(req.body), // fixed `json.stringify` to `JSON.stringify`
            
            {
                "svix-id": req.headers["svix-id"],
                "svix-timestamp": req.headers["svix-timestamp"], // fixed `svix=timestamp` to `svix-timestamp`
                "svix-signature": req.headers["svix-signature"]
            }
        );

        // getting data from request body
        const { data, type } = req.body;
        // type: the event type, e.g., "user.created" or "user.updated"
        // data: the actual user data (email, id, name, etc.

        // switch cases for different events
        switch (type) {
            case "user.created": {
                const userData = {
                    _id: data.id,
                    email: data.email_addresses[0].email_address, // fixed typo: email_adresses → email_addresses
                    name: data.first_name + " " + data.last_name,
                    image: data.image_url,
                    resume: ""
                };
                // saving data in database
                await User.create(userData);
                res.json({});
                break;
            }
// This builds a new userData object with the updated user information from Clerk.
            case "user.updated": {
                const userData = {
                    email: data.email_addresses[0].email_address, // fixed typo
                    name: data.first_name + " " + data.last_name,
                    image: data.image_url
                };
                // Goal: Update the user in your own database using the Clerk user ID (which you saved as _id in your DB).
                await User.findByIdAndUpdate(data.id, userData);
                // sending response using json method
                res.json({});
                break;
            }

            case "user.deleted": {
                await User.findByIdAndDelete(data.id);
                res.json({});
                break;
            }

            default:
                break;
        }

    } catch (error) {
        // You should probably log or return the error
        console.log(error.message);
        res.json({ success: false, message: 'webhooks error' });
    }
};
