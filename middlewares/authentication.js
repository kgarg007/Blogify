const {validateToken} = require("../services/authentication");
function checkForAuthenticationCookie(cookieName) {
    return (req, res, next) => {
        console.log("Cookies:", req.cookies);

        const tokenCookieValue = req.cookies[cookieName];

        console.log("Token:", tokenCookieValue);

        if (!tokenCookieValue) {
            return next();
        }

        try {
            const userPayload = validateToken(tokenCookieValue);

            console.log("Payload:", userPayload);

            req.user = userPayload;
        } catch (error) {
            console.log(error);
        }

        return next();
    };
}

module.exports = {
    checkForAuthenticationCookie,
};