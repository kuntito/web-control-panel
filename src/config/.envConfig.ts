/// <reference types="vite/client" />  

const requiredVariables = [
    "VITE_SOUNDS_API_BASE_URL",
] as const;

for (const key of requiredVariables){
    if (!import.meta.env[key]) {
        throw new Error(`missing environment variable: ${key}`);
    }
}

// union type of all the variables in `requiredVariables`
// it's functionally equivalent to: "FOO" | "BAR" ...",
// where `FOO` and `BAR` are environment variable names
type RequiredVariableKey = (typeof requiredVariables)[number];

// this allows ts to recognize `envConfig.FOO`, ...
type ConfigType = Record<RequiredVariableKey, string>;

export const envConfig = Object.fromEntries(
    requiredVariables.map((key) => [key, import.meta.env[key]!])
) as ConfigType;