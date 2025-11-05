import bcrypt from "bcrypt";

const password = "msizi007";
const hash = "$2b$10$jOzuF0CxOLbd/To7ktY9TuLS8Y4IpMqth.uP1jQ0UEpST5RsZXjvi";

const isMatch = await bcrypt.compare(password, hash);
console.log(isMatch);
