import variables from '$css/variables.module.scss'
import { dotted_to_object, de_scss } from '$routes/utils.ts'

export const scssvars = dotted_to_object(de_scss(variables))
