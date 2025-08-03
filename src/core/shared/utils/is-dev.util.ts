import * as dotenv from 'dotenv'
import { ConfigService } from "@nestjs/config";

dotenv.config()

export function isDev(configSerice: ConfigService) {
    return configSerice.getOrThrow<string>("NODE_ENV") === "development"
}

export const IS_DEV_ENV = process.env.NODE_END === "development"