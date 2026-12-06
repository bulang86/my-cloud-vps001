const accountId = process.env.CF_ACCOUNT_ID;
const token = process.env.CF_API_TOKEN;
console.log("accountId 长度:", (accountId||"").length, "| token 长度:", (token||"").length);
