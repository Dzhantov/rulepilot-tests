export type WaitlistRequest = {
    email?: string;
};

// Builds a WaitlistRequest object with the given email address. 
// If the email is undefined, it returns an empty object used for invalid requests scenario.

export function buildWaitlistRequest(email?: string): WaitlistRequest {
    return  email === undefined ? {} : { email };
}