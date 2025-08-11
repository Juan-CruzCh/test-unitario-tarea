import { ConfigModule, ConfigService } from "@nestjs/config";
ConfigModule.forRoot(
    {
        isGlobal: true
    }
)

const configService = new ConfigService()
export const nombreBd = configService.get<string>('NOMBRE_BD')
export const userBd = configService.get<string>('USER_BD')
export const passowrdBd = configService.get<string>('PASSWORD_BD')
export const hostDb = configService.get<string>('HOST_DB')
