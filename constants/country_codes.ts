import countryCodesJson from "@/country_codes.json"
import z from "zod"

const schema = z.object({
    "name": z.string(),
    "code": z.string(),
    "dial_code": z.string(),
  })

const countryCodes = schema.array().parse(countryCodesJson)

export default countryCodes