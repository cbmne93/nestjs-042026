import { applyDecorators, UseGuards } from "@nestjs/common";
import { ValidRoles } from "../interfaces";
import { RoleProteted } from "./role-proteted.decorator";
import { AuthGuard } from "@nestjs/passport";
import { UserRoleGuard } from "../guards/user-role.guard";

export function Auth(...roles: ValidRoles[]) {

    return applyDecorators(
        RoleProteted(...roles),
        UseGuards(AuthGuard(), UserRoleGuard)
    )
}